export const dynamic = "force-dynamic";

import {AdminAnimeRapManager, type AdminAnimeRapReleaseRow} from "@/components/admin-anime-rap-manager";
import {prisma} from "@/lib/db/prisma";
import {toDateInputValue} from "@/lib/db/serialization";
import {readSiteSettings} from "@/lib/repositories/site-settings";

export default async function AdminAnimeRapPage() {
  const [siteSettings, releases] = await Promise.all([
    readSiteSettings(),
    prisma.release.findMany({
      where: {catalogScope: "VVVIRUZ"},
      orderBy: [
        {isPublished: "desc"},
        {releaseDate: {sort: "desc", nulls: "last"}},
        {title: "asc"}
      ],
      select: {
        id: true,
        slug: true,
        title: true,
        type: true,
        releaseDate: true,
        isPublished: true,
        isAnimeRap: true,
        animeFranchise: true,
        characterFocus: true
      }
    })
  ]);

  const initialReleases: AdminAnimeRapReleaseRow[] = releases.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    type: item.type,
    release_date: toDateInputValue(item.releaseDate),
    is_published: item.isPublished,
    is_anime_rap: item.isAnimeRap,
    anime_franchise: item.animeFranchise || "",
    character_focus: item.characterFocus || ""
  }));

  return (
    <AdminAnimeRapManager
      initialReleases={initialReleases}
      initialSettings={siteSettings.site_content.anime_rap}
    />
  );
}
