export const DATABASE_SNAPSHOT_FILE_STEM = "vcc-db-snapshot";
export const ENCRYPTED_BACKUP_FILE_SUFFIX = ".json.gz.enc";

// Keep encrypted files discoverable under the two historical search prefixes.
export const DATABASE_SNAPSHOT_NAME_PREFIXES = [
  `${DATABASE_SNAPSHOT_FILE_STEM}-`,
  "db-snapshot",
  "database_snapshot"
] as const;

export function formatBackupFileName(stem: string, createdAt: Date) {
  const timestamp = createdAt.toISOString().replace(/[:.]/g, "-");
  return `${stem}-${timestamp}${ENCRYPTED_BACKUP_FILE_SUFFIX}`;
}
