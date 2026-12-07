export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import {NextResponse} from "next/server";
import {revalidateTag} from "next/cache";
import {z} from "zod";

import {requireAuthenticatedApiRequest} from "@/lib/auth/server";
import {prisma} from "@/lib/db/prisma";
import {toDateInputValue} from "@/lib/db/serialization";
import {PUBLIC_CACHE_TAGS} from "@/lib/public-cache-tags";
import {isPlainPublicMetadata} from "@/lib/release-metadata";
import {readSiteSettings, writeSiteSettings} from "@/lib/repositories/site-settings";
import {adminErrorResponse} from "@/lib/server/admin-error-response";
import {submitIndexNowUrls} from "@/lib/server/indexnow";

const animeRapSettingsSchema = z.object({
  eyebrow: z.string().trim().min(1, "Hero eyebrow is required.").max(120),
  heading: z.string().trim().min(1, "Hero heading is required.").max(140),
  intro: z.string().trim().min(1, "Editorial intro is required.").max(1000),
  seo_title: z.string().trim().min(1, "SEO title is required.").max(120),
  seo_description: z
    .string()
    .trim()
    .min(1, "SEO description is required.")
    .max(160, "SEO description must be 160 characters or fewer."),
  franchise_order: z.array(z.string().trim().min(1).max(80)).max(40).default([])
});

const releaseAssignmentSchema = z.object({
  id: z.string().trim().min(1),
  is_anime_rap: z.boolean(),
  anime_franchise: z.string().trim().max(120).default(""),
  character_focus: z.string().trim().max(160).default("")
});

const updateAnimeRapPayloadSchema = z.object({
  settings: animeRapSettingsSchema,
  releases: z.array(releaseAssignmentSchema).max(500)
});

function validatePlainTextField(value: string, label: string): string | null {
  if (value && !isPlainPublicMetadata(value)) {
    return `${label} must be plain text without HTML tags or raw URLs.`;
  }
  return null;
}

export async function GET(request: Request) {
  const auth = await requireAuthenticatedApiRequest(request);
  if (auth instanceof Response) {
    return auth;
  }

  try {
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

    return NextResponse.json({
      settings: siteSettings.site_content.anime_rap,
      releases: releases.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        type: item.type,
        release_date: toDateInputValue(item.releaseDate),
        is_published: item.isPublished,
        is_anime_rap: item.isAnimeRap,
        anime_franchise: item.animeFranchise || "",
        character_focus: item.characterFocus || ""
      }))
    });
  } catch (error) {
    return adminErrorResponse(error, {
      context: "anime-rap.get",
      fallbackMessage: "Anime Rap hub settings could not be loaded."
    });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAuthenticatedApiRequest(request);
  if (auth instanceof Response) {
    return auth;
  }

  const body = await request.json().catch(() => null);
  const parsed = updateAnimeRapPayloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {message: parsed.error.issues[0]?.message ?? "Invalid Anime Rap hub payload."},
      {status: 400}
    );
  }

  const {settings, releases} = parsed.data;

  const settingsChecks = [
    validatePlainTextField(settings.eyebrow, "Hero eyebrow"),
    validatePlainTextField(settings.heading, "Hero heading"),
    validatePlainTextField(settings.intro, "Editorial intro"),
    validatePlainTextField(settings.seo_title, "SEO title"),
    validatePlainTextField(settings.seo_description, "SEO description")
  ].filter(Boolean);

  if (settingsChecks.length > 0) {
    return NextResponse.json({message: settingsChecks[0]}, {status: 400});
  }

  for (const franchise of settings.franchise_order) {
    const err = validatePlainTextField(franchise, "Franchise order entry");
    if (err) {
      return NextResponse.json({message: err}, {status: 400});
    }
  }

  for (const row of releases) {
    const franchiseErr = validatePlainTextField(row.anime_franchise, "Anime franchise");
    if (franchiseErr) {
      return NextResponse.json({message: franchiseErr}, {status: 400});
    }
    const charErr = validatePlainTextField(row.character_focus, "Character focus");
    if (charErr) {
      return NextResponse.json({message: charErr}, {status: 400});
    }
  }

  try {
    const existingSettings = await readSiteSettings();
    const savedSiteSettings = await writeSiteSettings({
      ...existingSettings,
      site_content: {
        ...existingSettings.site_content,
        anime_rap: settings
      }
    });

    const releaseIds = releases.map((r) => r.id);
    const existingReleases =
      releaseIds.length > 0
        ? await prisma.release.findMany({
            where: {
              id: {in: releaseIds},
              catalogScope: "VVVIRUZ"
            },
            select: {
              id: true,
              isAnimeRap: true,
              animeFranchise: true,
              characterFocus: true
            }
          })
        : [];

    const existingMap = new Map(existingReleases.map((r) => [r.id, r]));
    const now = new Date();
    const pendingUpdates = releases.filter((row) => {
      const current = existingMap.get(row.id);
      if (!current) return false;
      return (
        current.isAnimeRap !== row.is_anime_rap ||
        (current.animeFranchise || "") !== row.anime_franchise ||
        (current.characterFocus || "") !== row.character_focus
      );
    });

    if (pendingUpdates.length > 0) {
      await prisma.$transaction(
        pendingUpdates.map((row) =>
          prisma.release.update({
            where: {id: row.id},
            data: {
              isAnimeRap: row.is_anime_rap,
              animeFranchise: row.anime_franchise,
              characterFocus: row.character_focus,
              updatedOn: now
            }
          })
        )
      );
    }

    revalidateTag(PUBLIC_CACHE_TAGS.siteSettings);
    revalidateTag(PUBLIC_CACHE_TAGS.releases);

    void submitIndexNowUrls(["/anime-rap", "/sitemap.xml"]).catch(() => null);

    return NextResponse.json({
      ok: true,
      updatedReleasesCount: pendingUpdates.length,
      settings: savedSiteSettings.site_content.anime_rap
    });
  } catch (error) {
    return adminErrorResponse(error, {
      context: "anime-rap.update",
      fallbackMessage: "Anime Rap hub changes could not be saved."
    });
  }
}
