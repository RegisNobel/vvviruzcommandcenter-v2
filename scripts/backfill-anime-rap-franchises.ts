import {prisma} from "../lib/db/prisma";
import {findCatalogFranchisePreset} from "../lib/anime-rap-catalog";

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const releases = await prisma.release.findMany({
    where: {catalogScope: "VVVIRUZ"},
    select: {
      id: true,
      slug: true,
      title: true,
      type: true,
      isAnimeRap: true,
      animeFranchise: true,
      characterFocus: true
    },
    orderBy: [{releaseDate: "desc"}, {title: "asc"}]
  });

  let updated = 0;
  let skipped = 0;

  for (const release of releases) {
    const preset = findCatalogFranchisePreset({
      slug: release.slug,
      title: release.title,
      type: release.type
    });
    if (!preset) {
      skipped += 1;
      continue;
    }

    const changed =
      release.isAnimeRap !== preset.isAnimeRap ||
      release.animeFranchise !== preset.animeFranchise ||
      release.characterFocus !== preset.characterFocus;

    if (!changed) {
      skipped += 1;
      continue;
    }

    if (dryRun) {
      console.log(
        `[DRY RUN] ${release.slug}: isAnimeRap=${preset.isAnimeRap}, franchise="${preset.animeFranchise}", character="${preset.characterFocus}"`
      );
    } else {
      await prisma.release.update({
        where: {id: release.id},
        data: {
          isAnimeRap: preset.isAnimeRap,
          animeFranchise: preset.animeFranchise,
          characterFocus: preset.characterFocus,
          updatedOn: new Date()
        }
      });
      console.log(
        `Updated ${release.slug}: isAnimeRap=${preset.isAnimeRap}, franchise="${preset.animeFranchise}", character="${preset.characterFocus}"`
      );
    }
    updated += 1;
  }

  console.log(`Done (${dryRun ? "dry run" : "applied"}). Updated: ${updated}, Unchanged/Skipped: ${skipped}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
