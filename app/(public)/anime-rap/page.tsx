export const dynamic = "force-dynamic";

import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import type {Metadata} from "next";

import {
  PublicAnimeRapCatalog,
  type AnimeRapFranchiseGroup
} from "@/components/public-anime-rap-catalog";
import {stringifyJsonLd} from "@/lib/json-ld";
import {getPublicSiteUrl} from "@/lib/public-site-url";
import {PUBLIC_MUSIC_GROUP_ID} from "@/lib/public-site-schema";
import {formatPublicReleaseDate, getPublicReleaseDiscoveryMetadata} from "@/lib/public-utils";
import {deriveReleaseLanguages} from "@/lib/release-seo";
import {getPublishedAnimeRapReleases, getSiteSettings} from "@/lib/repositories/public-site";
import type {PublicReleaseRecord} from "@/lib/types";
import {slugify} from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();
  const hub = siteSettings.site_content.anime_rap;

  return {
    title: {absolute: hub.seo_title},
    description: hub.seo_description,
    alternates: {canonical: "/anime-rap"},
    openGraph: {
      type: "website",
      title: hub.seo_title,
      description: hub.seo_description,
      url: "/anime-rap"
    },
    twitter: {
      card: "summary",
      title: hub.seo_title,
      description: hub.seo_description
    }
  };
}

function groupByFranchise(
  tracks: PublicReleaseRecord[],
  franchiseOrder: string[]
): AnimeRapFranchiseGroup[] {
  const buckets = new Map<string, PublicReleaseRecord[]>();
  const fallbackLabel = "More Anime Rap";
  const rankMap = new Map<string, number>(
    franchiseOrder.map((name, index) => [name.trim().toLowerCase(), index])
  );

  for (const track of tracks) {
    const key = track.anime_franchise?.trim() || fallbackLabel;
    const list = buckets.get(key) ?? [];
    list.push(track);
    buckets.set(key, list);
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => {
      if (a === fallbackLabel) return 1;
      if (b === fallbackLabel) return -1;
      const rankA = rankMap.get(a.toLowerCase());
      const rankB = rankMap.get(b.toLowerCase());
      if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
      if (rankA !== undefined) return -1;
      if (rankB !== undefined) return 1;
      return a.localeCompare(b);
    })
    .map(([name, groupTracks]) => ({
      name,
      anchor: slugify(name) || "anime-rap",
      tracks: groupTracks.map((track) => ({
        appleMusicUrl: track.apple_music_url,
        characterFocus: track.character_focus?.trim() || "",
        coverArtAltText: getPublicReleaseDiscoveryMetadata(track).coverArtAltText,
        coverArtPath: track.cover_art_path,
        featuredVideoUrl: track.featured_video_url,
        franchise: name,
        id: track.id,
        languages: deriveReleaseLanguages({
          languages: track.languages,
          lyrics_en: track.lyrics_en,
          lyrics_fr: track.lyrics_fr,
          lyrics_es: track.lyrics_es
        }),
        releaseDateLabel: formatPublicReleaseDate(track.release_date),
        slug: track.slug,
        snippet:
          track.seo_description?.trim() ||
          track.meta_description?.trim() ||
          track.public_description?.trim() ||
          "",
        spotifyUrl: track.spotify_url,
        title: track.title,
        youtubeUrl: track.youtube_url,
        youtubeVideoId: track.youtube_video_id
      }))
    }));
}

export default async function AnimeRapPillarPage() {
  const [tracks, siteSettings] = await Promise.all([
    getPublishedAnimeRapReleases(),
    getSiteSettings()
  ]);
  const hub = siteSettings.site_content.anime_rap;
  const groups = groupByFranchise(tracks, hub.franchise_order);
  const canonicalUrl = getPublicSiteUrl("/anime-rap");

  const pillarJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#page`,
        url: canonicalUrl,
        name: hub.seo_title,
        description: hub.seo_description,
        about: {
          "@type": "MusicGroup",
          "@id": PUBLIC_MUSIC_GROUP_ID,
          name: "vvviruz",
          url: getPublicSiteUrl("/")
        },
        mainEntity: {"@id": `${canonicalUrl}#itemlist`}
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        name: "vvviruz Anime Rap & Trilingual Nerdcore Catalog",
        numberOfItems: tracks.length,
        itemListElement: tracks.map((track, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: getPublicSiteUrl(`/music/${encodeURIComponent(track.slug)}`),
          name: track.character_focus?.trim()
            ? `${track.title} (${track.character_focus.trim()} Anime Rap)`
            : track.title,
          item: {
            "@type": "MusicRecording",
            name: track.title,
            url: getPublicSiteUrl(`/music/${encodeURIComponent(track.slug)}`),
            byArtist: {
              "@type": "MusicGroup",
              "@id": PUBLIC_MUSIC_GROUP_ID,
              name: "vvviruz"
            }
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {"@type": "ListItem", position: 1, name: "Home", item: getPublicSiteUrl("/")},
          {"@type": "ListItem", position: 2, name: "Anime Rap", item: canonicalUrl}
        ]
      }
    ]
  };

  return (
    <div className="public-page-wrap">
      <script
        dangerouslySetInnerHTML={{__html: stringifyJsonLd(pillarJsonLd)}}
        type="application/ld+json"
      />

      <div className="space-y-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#8b94a3]">
          <Link className="transition hover:text-[#f5f3ee]" href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#f2c85b]">Anime Rap</span>
        </nav>

        {/* Pillar Hero & Editorial Intro */}
        <header className="public-panel relative overflow-hidden px-6 py-9 sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_20%,rgba(242,200,91,0.14),transparent_40%)]" />
          <div className="relative max-w-4xl space-y-5">
            <p className="public-eyebrow">{hub.eyebrow}</p>
            <h1 className="public-heading text-4xl font-bold tracking-tight sm:text-6xl">
              {hub.heading}
            </h1>
            <p className="max-w-3xl text-base leading-7 text-[#c5cbd4]">
              {hub.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="rounded-full border border-[rgba(242,200,91,0.45)] bg-[rgba(242,200,91,0.12)] px-3.5 py-1 font-mono text-xs font-semibold text-[#f2c85b]">
                {tracks.length} {tracks.length === 1 ? "Track" : "Tracks"}
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-xs font-semibold text-[#f5f3ee]">
                {groups.length} {groups.length === 1 ? "Franchise Group" : "Franchise Groups"}
              </span>
              <Link
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f2c85b] hover:text-[#ffd970]"
                href="/breaking-barz"
              >
                Explore Breaking Barz <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </header>

        {groups.length > 0 ? (
          <PublicAnimeRapCatalog groups={groups} />
        ) : (
          <section className="public-panel px-6 py-12 text-center">
            <h2 className="text-xl font-bold text-[#f5f3ee]">Anime Rap tracks coming soon</h2>
            <p className="mt-2 text-sm text-[#9aa2ae]">
              Mark any published release with &ldquo;Include on /anime-rap hub&rdquo; in Command Center to feature it here.
            </p>
            <Link className="public-action-primary mt-6" href="/music">
              Browse Full Music Catalog <ArrowUpRight size={15} />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
