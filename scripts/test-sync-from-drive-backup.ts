import assert from "node:assert/strict";
import {mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {test, type TestContext} from "node:test";
import {gzipSync} from "node:zlib";

import {checksumSha256, encryptBackupArtifact} from "../lib/backups/encryption";
import {describeLocalDriveRestoreFailure, syncLocalDatabaseSnapshot} from "../lib/backups/local-drive-restore";

const secret = "synthetic-fixture-key-never-used-outside-this-test";
process.env.BACKUP_ENCRYPTION_SECRET = secret;

const exportedAt = "2026-10-12T14:00:00.000Z";
const fileId = "fixture-db-id";
const name = "vcc-db-snapshot-2026-10-12T14-00-00-000Z.json.gz.enc";
const snapshot = JSON.stringify({exportedAt, schemaVersion: 15, releases: [{id: "fixture-release"}]});
const encrypted = encryptBackupArtifact(gzipSync(snapshot));
const previousSnapshot = Buffer.from("previous snapshot must survive byte for byte");
const configuration = {
  GOOGLE_DRIVE_OAUTH_CLIENT_ID: "fixture-shell-client",
  GOOGLE_DRIVE_OAUTH_CLIENT_SECRET: "fixture-secret",
  GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN: "fixture-refresh",
  BACKUP_ENCRYPTION_SECRET: secret
};

async function setup(t: TestContext) {
  const tempRoot = await realpath(os.tmpdir());
  const cwd = await mkdtemp(path.join(tempRoot, "vcc-test-drive-"));
  t.after(async () => {
    const resolved = await realpath(cwd);
    assert.equal(path.dirname(resolved), tempRoot);
    assert.ok(path.basename(resolved).startsWith("vcc-test-drive-"));
    await rm(resolved, {recursive: true, force: true});
  });
  const storage = path.join(cwd, "storage");
  const target = path.join(storage, "production-data-snapshot.json");
  await mkdir(storage);
  await writeFile(target, previousSnapshot);
  return {
    sync: (fetchImpl: typeof fetch, options: {args?: string[]; environment?: Record<string, string | undefined>} = {}) =>
      syncLocalDatabaseSnapshot({cwd, environment: configuration, fetchImpl, ...options}),
    async assertUnchanged() {
      assert.deepEqual(await readFile(target), previousSnapshot);
      assert.deepEqual(await readdir(storage), ["production-data-snapshot.json"]);
    },
    cwd,
    target
  };
}

function binary(data: Buffer) {
  return new Response(new Uint8Array(data), {headers: {"content-type": "application/octet-stream"}});
}

function mockDrive(options: {
  artifact?: Buffer;
  folderId?: string;
  sha256?: string | null;
  pinned?: boolean;
  download?: () => Response;
  credentials?: Record<string, string>;
  size?: string;
  paginate?: boolean;
} = {}) {
  const requests: string[] = [];
  const artifact = options.artifact ?? encrypted;
  const entry = {
    id: fileId,
    name,
    createdTime: exportedAt,
    mimeType: "application/octet-stream",
    trashed: false,
    size: options.size ?? String(artifact.length),
    sha256Checksum: options.sha256 === null ? undefined : options.sha256 ?? checksumSha256(artifact)
  };
  const fetchImpl: typeof fetch = async (url, init) => {
    const request = new URL(String(url));
    requests.push(request.pathname);
    if (request.origin === "https://oauth2.googleapis.com" && request.pathname === "/token") {
      assert.equal(init?.method, "POST");
      assert.ok(init?.body instanceof URLSearchParams);
      assert.deepEqual(Object.fromEntries(init.body), {
        client_id: configuration.GOOGLE_DRIVE_OAUTH_CLIENT_ID,
        client_secret: configuration.GOOGLE_DRIVE_OAUTH_CLIENT_SECRET,
        refresh_token: configuration.GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN,
        grant_type: "refresh_token",
        ...options.credentials
      });
      return Response.json({access_token: "fixture-access"});
    }

    assert.equal(request.origin, "https://www.googleapis.com");
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer fixture-access");
    if (request.pathname === "/drive/v3/files") {
      assert.ok(!options.pinned, "Pinned recovery should not need Drive folder listing.");
      const query = request.searchParams.get("q");
      assert.ok(query?.includes(`'${options.folderId ?? "root"}' in parents`));
      assert.ok(query?.includes("name contains 'vcc-db-snapshot"));
      assert.ok(query?.includes("trashed = false"));
      const manifest = {...entry, id: "fixture-manifest", name: "vcc-asset-manifest-2026-10-12T15-00-00-000Z.json.gz.enc"};
      if (options.paginate && !request.searchParams.has("pageToken")) {
        return Response.json({files: [manifest], nextPageToken: "fixture-next"});
      }
      if (options.paginate) assert.equal(request.searchParams.get("pageToken"), "fixture-next");
      return Response.json({files: [manifest, entry]});
    }

    assert.equal(request.pathname, `/drive/v3/files/${fileId}`);
    if (request.searchParams.get("alt") === "media") {
      return options.download ? options.download() : binary(artifact);
    }
    assert.ok(options.pinned, "Expected metadata lookup only for a pinned recovery.");
    return Response.json(entry);
  };
  return {fetchImpl, requests};
}

test("finds the current filename in Drive root and replaces the snapshot only after verification", async (t) => {
  const fixture = await setup(t);
  const drive = mockDrive({paginate: true});
  const result = await fixture.sync(drive.fetchImpl);
  assert.deepEqual(drive.requests, ["/token", "/drive/v3/files", "/drive/v3/files", `/drive/v3/files/${fileId}`]);
  assert.equal(result.verification, "drive-checksum");
  assert.equal(result.exportedAt, exportedAt);
  assert.equal(await readFile(fixture.target, "utf8"), snapshot);
  assert.deepEqual(await readdir(path.dirname(fixture.target)), ["production-data-snapshot.json"]);
});

test("loads local Drive settings without Prisma and keeps shell overrides", async (t) => {
  const fixture = await setup(t);
  await writeFile(path.join(fixture.cwd, ".env"), [
    "GOOGLE_DRIVE_OAUTH_CLIENT_ID=base-client",
    "GOOGLE_DRIVE_OAUTH_CLIENT_SECRET=base-secret",
    "GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN=fixture-refresh",
    "GOOGLE_DRIVE_BACKUP_FOLDER_ID=base-folder"
  ].join("\n"));
  await writeFile(path.join(fixture.cwd, ".env.local"), [
    "GOOGLE_DRIVE_OAUTH_CLIENT_ID=local-client",
    "GOOGLE_DRIVE_OAUTH_CLIENT_SECRET='fixture-secret'",
    "GOOGLE_DRIVE_BACKUP_FOLDER_ID=local-folder",
    `BACKUP_ENCRYPTION_SECRET=${secret}`
  ].join("\n"));
  const legacy = JSON.stringify({exportedAt, releases: [], lyricProjects: []});
  const drive = mockDrive({folderId: "local-folder", sha256: null, artifact: encryptBackupArtifact(gzipSync(legacy))});
  const result = await fixture.sync(drive.fetchImpl, {
    environment: {GOOGLE_DRIVE_OAUTH_CLIENT_ID: configuration.GOOGLE_DRIVE_OAUTH_CLIENT_ID}
  });
  assert.equal(result.verification, "authenticated-encryption");
  assert.equal(await readFile(fixture.target, "utf8"), legacy);
});

test("an HTTP download failure preserves the previous snapshot", async (t) => {
  const fixture = await setup(t);
  const drive = mockDrive({
    download: () => Response.json({error: "provider-response-should-not-appear"}, {status: 503})
  });
  await assert.rejects(fixture.sync(drive.fetchImpl), (error: unknown) => {
    const message = describeLocalDriveRestoreFailure(error);
    assert.match(message, /GOOGLE_DRIVE_DOWNLOAD_FAILED.*503/);
    assert.doesNotMatch(message, /provider-response-should-not-appear/);
    return true;
  });
  await fixture.assertUnchanged();
});

test("an interrupted download preserves the previous snapshot", async (t) => {
  const fixture = await setup(t);
  const drive = mockDrive({
    download: () => new Response(new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(encrypted.subarray(0, 20)));
      },
      pull(controller) {
        controller.error(new Error("network interrupted"));
      }
    }))
  });
  await assert.rejects(fixture.sync(drive.fetchImpl), /GOOGLE_DRIVE_STREAM_INTERRUPTED/);
  await fixture.assertUnchanged();
});

test("an oversized encrypted backup is rejected before a download can start", async (t) => {
  const fixture = await setup(t);
  const drive = mockDrive({size: String(128 * 1024 * 1024 + 1)});
  await assert.rejects(fixture.sync(drive.fetchImpl), /128 MiB/);
  assert.deepEqual(drive.requests, ["/token", "/drive/v3/files"]);
  await fixture.assertUnchanged();
});

test("an authenticated asset manifest or malformed JSON preserves the previous snapshot", async (t) => {
  const fixture = await setup(t);
  for (const [body, expected] of [
    [JSON.stringify({exportedAt, driver: "local", assets: []}), /does not contain a database snapshot/],
    ["not JSON", /not valid compressed JSON/],
    [JSON.stringify({exportedAt, releases: [], artistProfiles: [null]}), /invalid table data/]
  ] as const) {
    const drive = mockDrive({artifact: encryptBackupArtifact(gzipSync(body))});
    await assert.rejects(fixture.sync(drive.fetchImpl), expected);
    await fixture.assertUnchanged();
  }
});

test("a tampered encrypted payload preserves the previous snapshot", async (t) => {
  const fixture = await setup(t);
  const payload = JSON.parse(encrypted.toString("utf8"));
  payload.tag = Buffer.alloc(16).toString("base64url");
  const drive = mockDrive({artifact: Buffer.from(JSON.stringify(payload))});
  await assert.rejects(fixture.sync(drive.fetchImpl), /Could not authenticate the encrypted backup/);
  await fixture.assertUnchanged();
});

test("pinned recovery requires the caller's digest even when Drive's digest matches", async (t) => {
  const fixture = await setup(t);
  const pin = ["--file-id", fileId, "--size", String(encrypted.length), "--sha256"];
  const wrongPin = mockDrive({pinned: true});
  await assert.rejects(fixture.sync(wrongPin.fetchImpl, {args: [...pin, "0".repeat(64)]}), /BACKUP_ENCRYPTED_HASH_MISMATCH/);
  await fixture.assertUnchanged();

  const validPin = mockDrive({pinned: true});
  const result = await fixture.sync(validPin.fetchImpl, {args: [...pin, checksumSha256(encrypted)]});
  assert.equal(result.verification, "pinned-checksum");
  assert.equal(await readFile(fixture.target, "utf8"), snapshot);
});
