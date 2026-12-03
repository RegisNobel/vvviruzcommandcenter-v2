import "server-only";

import {randomUUID} from "node:crypto";
import {mkdir, open, readFile, rename, unlink} from "node:fs/promises";
import path from "node:path";
import {parseEnv} from "node:util";
import {gunzipSync} from "node:zlib";

import {decryptBackupArtifact} from "./encryption";
import {
  BackupRetrievalError,
  downloadEncryptedGoogleDriveBackup,
  readNormalizedGoogleDriveOAuthCredentials,
  refreshGoogleDriveOAuthAccessToken,
  retrievePinnedEncryptedGoogleDriveBackup
} from "./google-drive-retrieval";
import {listGoogleDriveSnapshots} from "./google-drive-snapshots";

const MAX_ENCRYPTED_BYTES = 128 * 1024 * 1024;
const MAX_SNAPSHOT_BYTES = 256 * 1024 * 1024;
const PIN_FLAGS = ["--file-id", "--size", "--sha256"] as const;

type PinnedBackup = {
  fileId: string;
  sizeBytes: number;
  sha256: string;
};

class LocalRestoreError extends Error {}

async function readOptionalEnvFile(filePath: string) {
  try {
    return parseEnv(await readFile(filePath, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw new LocalRestoreError(`Could not read local settings from ${path.basename(filePath)}.`);
  }
}

function requireSupportedSize(sizeBytes: number | undefined): number {
  if (typeof sizeBytes !== "number" || !Number.isSafeInteger(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_ENCRYPTED_BYTES) {
    throw new LocalRestoreError("The encrypted backup must report a size between 1 byte and 128 MiB.");
  }
  return sizeBytes;
}

function parsePinnedBackup(args: readonly string[]): PinnedBackup | undefined {
  if (args.length === 0) return undefined;

  const values = new Map<string, string>();
  for (let index = 0; index < args.length; index += 2) {
    const flag = args[index];
    const value = args[index + 1];
    if (!PIN_FLAGS.some((supported) => supported === flag) || !value || values.has(flag)) {
      throw new LocalRestoreError("For a pinned backup, provide --file-id, --size, and --sha256 exactly once.");
    }
    values.set(flag, value);
  }

  const fileId = values.get("--file-id");
  const size = values.get("--size");
  const sha256 = values.get("--sha256")?.toLowerCase();
  if (!fileId || !/^[A-Za-z0-9_-]+$/.test(fileId) || !size || !/^\d+$/.test(size) || !sha256 || !/^[a-f0-9]{64}$/.test(sha256)) {
    throw new LocalRestoreError("Provide a Drive file ID, encrypted size in bytes, and a 64-character SHA-256 digest.");
  }
  return {fileId, sizeBytes: requireSupportedSize(Number(size)), sha256};
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function decodeDatabaseSnapshot(encrypted: Buffer, secret: string) {
  let compressed: Buffer;
  try {
    compressed = decryptBackupArtifact(encrypted, secret);
  } catch {
    throw new LocalRestoreError("Could not authenticate the encrypted backup. Check the encryption key and backup file.");
  }

  let bytes: Buffer;
  let document: unknown;
  try {
    bytes = gunzipSync(compressed, {maxOutputLength: MAX_SNAPSHOT_BYTES});
    document = JSON.parse(bytes.toString("utf8")) as unknown;
  } catch {
    throw new LocalRestoreError("The backup is not valid compressed JSON within the 256 MiB snapshot limit.");
  } finally {
    compressed.fill(0);
  }

  if (!isRecord(document) || typeof document.exportedAt !== "string" ||
      !Number.isFinite(Date.parse(document.exportedAt)) || !Array.isArray(document.releases) ||
      !document.releases.every((row: unknown) => isRecord(row) && typeof row.id === "string" && row.id.length > 0)) {
    throw new LocalRestoreError("The backup does not contain a database snapshot.");
  }

  for (const [name, value] of Object.entries(document)) {
    if (name === "exportedAt") continue;
    if (name === "schemaVersion" && typeof value === "number" && Number.isSafeInteger(value) && value > 0) continue;
    if (!Array.isArray(value) || !value.every(isRecord)) {
      throw new LocalRestoreError("The database snapshot contains invalid table data.");
    }
  }

  return {bytes, exportedAt: new Date(document.exportedAt).toISOString()};
}

async function writeSnapshot(outputPath: string, bytes: Buffer) {
  const directory = path.dirname(outputPath);
  const temporaryPath = path.join(directory, `.${path.basename(outputPath)}.${randomUUID()}.tmp`);
  let created = false;
  try {
    await mkdir(directory, {recursive: true});
    const file = await open(temporaryPath, "wx", 0o600);
    created = true;
    try {
      await file.writeFile(bytes);
      await file.sync();
    } finally {
      await file.close();
    }
    // Keep the original in place until the complete replacement is ready.
    await rename(temporaryPath, outputPath);
    created = false;
  } catch {
    throw new LocalRestoreError("Could not replace the local snapshot. Check access to the storage folder.");
  } finally {
    if (created) await unlink(temporaryPath).catch(() => {});
  }
}

export async function syncLocalDatabaseSnapshot(input: {
  cwd: string;
  args?: readonly string[];
  environment?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
}) {
  const pin = parsePinnedBackup(input.args ?? []);
  const environment = {
    ...await readOptionalEnvFile(path.join(input.cwd, ".env")),
    ...await readOptionalEnvFile(path.join(input.cwd, ".env.local")),
    ...(input.environment ?? process.env)
  };
  const secret = environment.BACKUP_ENCRYPTION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new LocalRestoreError("Configure BACKUP_ENCRYPTION_SECRET with the key used to encrypt the backups.");
  }

  const {credentials} = readNormalizedGoogleDriveOAuthCredentials(environment);
  const fetchImpl = input.fetchImpl ?? fetch;
  const accessToken = await refreshGoogleDriveOAuthAccessToken({credentials, fetchImpl});
  let encrypted: Buffer;
  let verification: "pinned-checksum" | "drive-checksum" | "authenticated-encryption";
  if (pin) {
    encrypted = await retrievePinnedEncryptedGoogleDriveBackup({
      accessToken, expectedFileId: pin.fileId, expectedSize: pin.sizeBytes,
      expectedSha256: pin.sha256, fetchImpl
    });
    verification = "pinned-checksum";
  } else {
    const [latest] = await listGoogleDriveSnapshots({
      accessToken,
      folderId: environment.GOOGLE_DRIVE_BACKUP_FOLDER_ID?.trim(),
      fetchImpl
    });
    if (!latest) throw new LocalRestoreError("No database snapshots were found in the Google Drive backup folder.");
    encrypted = await downloadEncryptedGoogleDriveBackup({
      accessToken, fileId: latest.id, expectedSize: requireSupportedSize(latest.sizeBytes),
      expectedSha256: latest.sha256Checksum, fetchImpl
    });
    verification = latest.sha256Checksum ? "drive-checksum" : "authenticated-encryption";
  }

  const {bytes, exportedAt} = decodeDatabaseSnapshot(encrypted, secret);
  const outputPath = path.join(input.cwd, "storage", "production-data-snapshot.json");
  await writeSnapshot(outputPath, bytes);
  return {outputPath, exportedAt, verification};
}

export function describeLocalDriveRestoreFailure(error: unknown) {
  if (error instanceof LocalRestoreError) return error.message;
  if (error instanceof BackupRetrievalError) {
    if (error.code === "BACKUP_CONFIGURATION_INVALID" && error.phase === "oauth-refresh") {
      return "Configure GOOGLE_DRIVE_OAUTH_CLIENT_ID, GOOGLE_DRIVE_OAUTH_CLIENT_SECRET, and GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN.";
    }
    const status = error.httpStatus === undefined ? "" : ` (HTTP ${error.httpStatus})`;
    return `Backup retrieval failed during ${error.phase}: ${error.code}${status}.`;
  }
  return "Google Drive sync failed. Check the backup configuration and try again.";
}
