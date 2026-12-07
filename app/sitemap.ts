export const dynamic = "force-dynamic";

import type {MetadataRoute} from "next";

import {getPublicProjectPath} from "@/lib/public-projects";
import {getPublicSiteUrl} from "@/lib/public-site-url";
import {
  getEligiblePublicProjects,
  getPublishedReleaseSlugs,
  getSiteSettings
} from "@/lib/repositories/public-site";
import {
  getPublishedArtistCatalogPaths,
  getPublishedArtistEditorialReleasePaths,
  getPublishedArtistSlugs
} from "@/lib/repositories/artist-profiles";
import {getPublishedBreakingBarzSitemapEntries} from "@/lib/repositories/breaking-barz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, releases, artists, artistReleases, artistCatalogs, siteSettings] =
    await Promise.all([
      getEligiblePublicProjects(),
      getPublishedReleaseSlugs(),
      getPublishedArtistSlugs(),
      getPublishedArtistEditorialReleasePaths(),
      getPublishedArtistCatalogPaths(),
      getSiteSettings()
    ]);
  const stablePaths = new Set([
    "/",
    "/anime-rap",
    "/music",
    "/projects",
    "/artists",
    "/about",
    "/exclusives"
  ]);

  if (siteSettings.site_content.commissions?.is_enabled) {
    stablePaths.add("/commissions");
  }

  if (siteSettings.site_content.vault?.is_enabled) {
    stablePaths.add("/vault");
  }

  const breakingBarzEntries = siteSettings.site_content.breaking_barz?.is_enabled
    ? await getPublishedBreakingBarzSitemapEntries()
    : [];
  if (siteSettings.site_content.breaking_barz?.is_enabled) {
    stablePaths.add("/breaking-barz");
  }

  const latestReleaseDate = releases.reduce<Date | undefined>(
    (latest, item) => (!latest || item.updatedOn > latest ? item.updatedOn : latest),
    undefined
  );

  return [
    ...Array.from(stablePaths).map((path) => ({
      url: getPublicSiteUrl(path),
      ...(latestReleaseDate && (path === "/" || path === "/anime-rap" || path === "/music")
        ? {lastModified: latestReleaseDate}
        : {})
    })),
    ...projects.map((project) => ({
      url: getPublicSiteUrl(getPublicProjectPath(project.slug)),
      lastModified: project.updatedAt
    })),
    ...releases.map((release) => ({
      url: getPublicSiteUrl(`/music/${encodeURIComponent(release.slug)}`),
      lastModified: release.updatedOn
    })),
    ...breakingBarzEntries.map((entry) => ({
      url: getPublicSiteUrl(`/breaking-barz/${encodeURIComponent(entry.slug)}`),
      lastModified: entry.updatedAt
    })),
    ...artists.map((artist) => ({
      url: getPublicSiteUrl(
        `/artists/${encodeURIComponent(artist.publishedSlug)}`
      ),
      lastModified: artist.updatedAt
    })),
    ...artistCatalogs.map((artist) => ({
      url: getPublicSiteUrl(
        `/artists/${encodeURIComponent(artist.artistSlug)}/releases`
      ),
      lastModified: artist.updatedAt
    })),
    ...artistReleases.map((release) => ({
      url: getPublicSiteUrl(
        `/artists/${encodeURIComponent(release.artistSlug)}/music/${encodeURIComponent(release.releaseSlug)}`
      ),
      lastModified: release.updatedAt
    }))
  ];
}
