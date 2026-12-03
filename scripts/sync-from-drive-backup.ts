import {describeLocalDriveRestoreFailure, syncLocalDatabaseSnapshot} from "../lib/backups/local-drive-restore";

const verificationLabels = {
  "pinned-checksum": "Matched the supplied backup SHA-256 and authenticated the encryption.",
  "drive-checksum": "Matched the Drive-reported SHA-256 and authenticated the encryption.",
  "authenticated-encryption": "Authenticated the encryption. Drive did not report a SHA-256."
};

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === "--help") {
    console.log("Usage: npm run db:sync:drive [-- --file-id ID --size BYTES --sha256 DIGEST]");
    return;
  }

  const result = await syncLocalDatabaseSnapshot({cwd: process.cwd(), args});
  console.log(verificationLabels[result.verification]);
  console.log(`Snapshot exported ${result.exportedAt} saved to ${result.outputPath}`);
  console.log("To import it separately, run npm run db:import:snapshot.");
}

void main().catch((error: unknown) => {
  console.error(describeLocalDriveRestoreFailure(error));
  process.exitCode = 1;
});
