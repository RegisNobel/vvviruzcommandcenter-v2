import "server-only";

import {DATABASE_SNAPSHOT_NAME_PREFIXES, ENCRYPTED_BACKUP_FILE_SUFFIX} from "@/lib/backups/artifact-names";

const DRIVE_FILES_URL = "https://www.googleapis.com/drive/v3/files";
const SNAPSHOT_LIST_LIMIT = 10;

export type DriveBackupSnapshot = {
  id: string;
  name: string;
  createdTime: string;
  sizeBytes?: number;
  sha256Checksum?: string;
};

type DriveListResponse = {
  files?: unknown;
  nextPageToken?: unknown;
  incompleteSearch?: boolean;
};

function parseSnapshotFile(value: unknown): DriveBackupSnapshot | null {
  if (!value || typeof value !== "object") return null;
  const {id, name, createdTime, size, sha256Checksum, mimeType} = value as Record<string, unknown>;
  if (
    typeof id !== "string" || !/^[\w-]+$/.test(id) ||
    typeof name !== "string" || !name.endsWith(ENCRYPTED_BACKUP_FILE_SUFFIX) ||
    !DATABASE_SNAPSHOT_NAME_PREFIXES.some(prefix => name.startsWith(prefix)) ||
    typeof createdTime !== "string" || !Number.isFinite(Date.parse(createdTime)) ||
    typeof mimeType !== "string" || mimeType.startsWith("application/vnd.google-apps.")
  ) return null;

  const sizeBytes = typeof size === "string" ? Number(size) : NaN;
  return {
    id,
    name,
    createdTime,
    sizeBytes: Number.isSafeInteger(sizeBytes) && sizeBytes > 0 ? sizeBytes : undefined,
    sha256Checksum: typeof sha256Checksum === "string" && /^[a-f0-9]{64}$/i.test(sha256Checksum)
      ? sha256Checksum.toLowerCase()
      : undefined
  };
}

export async function listGoogleDriveSnapshots(input: {
  accessToken: string;
  folderId?: string;
  fetchImpl?: typeof fetch;
}): Promise<DriveBackupSnapshot[]> {
  const folderId = input.folderId?.trim() || "root";
  if (!/^[\w-]+$/.test(folderId)) throw new Error("The Google Drive backup folder ID is invalid.");

  const nameFilter = DATABASE_SNAPSHOT_NAME_PREFIXES.map(prefix => `name contains '${prefix}'`).join(" or ");
  const query = new URLSearchParams({
    q: `'${folderId}' in parents and trashed = false and (${nameFilter})`,
    orderBy: "createdTime desc",
    pageSize: "20",
    fields: "nextPageToken,incompleteSearch,files(id,name,createdTime,size,sha256Checksum,mimeType)",
    includeItemsFromAllDrives: "true",
    supportsAllDrives: "true"
  });
  const fetchImpl = input.fetchImpl ?? fetch;
  const signal = AbortSignal.timeout(20_000);
  const snapshots: DriveBackupSnapshot[] = [];
  const requestedPages = new Set<string>();
  while (snapshots.length < SNAPSHOT_LIST_LIMIT) {
    let payload: DriveListResponse;
    try {
      const response = await fetchImpl(`${DRIVE_FILES_URL}?${query}`, {
        headers: {Authorization: `Bearer ${input.accessToken}`},
        redirect: "error",
        signal
      });
      if (!response.ok) throw new Error();
      payload = await response.json() as DriveListResponse;
    } catch {
      throw new Error(signal.aborted ? "Google Drive backup search timed out." : "Unable to list Google Drive backups.");
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload) || payload.incompleteSearch ||
      (payload.files !== undefined && !Array.isArray(payload.files))) {
      throw new Error("Google Drive did not return a complete backup list.");
    }

    for (const file of payload.files ?? []) {
      const snapshot = parseSnapshotFile(file);
      if (snapshot) snapshots.push(snapshot);
      if (snapshots.length === SNAPSHOT_LIST_LIMIT) break;
    }
    const next = payload.nextPageToken;
    if (typeof next !== "string" || !next) break;
    if (requestedPages.has(next)) throw new Error("Google Drive repeated a backup search page.");
    requestedPages.add(next);
    query.set("pageToken", next);
  }
  return snapshots;
}
