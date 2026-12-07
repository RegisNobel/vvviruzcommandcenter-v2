export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import type {Metadata} from "next";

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

type FranchiseGroup = {
  name: string;
  anchor: string;
  tracks: PublicReleaseRecord[];
};

function groupByFranchise(
  tracks: PublicReleaseRecord[],
  franchiseOrder: string[]
): FranchiseGroup[] {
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
      tracks: groupTracks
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
    <main className="public-page-wrap">
      <script
        dangerouslySetInnerHTML={{__html: stringifyJsonLd(pillarJsonLd)}}
        type="application/ld+json"
      />

      <div className="space-y-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#9aa2ae]">
          <Link className="transition hover:text-[#f5f3ee]" href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#f2c85b]">Anime Rap</span>
        </nav>

        {/* Pillar Hero & Editorial Intro */}
        <header className="public-panel relative overflow-hidden px-6 py-9 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_20%,rgba(242,200,91,0.16),transparent_38%)]" />
          <div className="relative max-w-4xl space-y-5">
            <p className="public-eyebrow">{hub.eyebrow}</p>
            <h1 className="public-heading text-4xl font-bold tracking-tight sm:text-6xl">
              {hub.heading}
            </h1>
            <p className="max-w-3xl text-base leading-7 text-[#d4dae3]">
              {hub.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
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

        {/* Franchise Quick Jump Strip */}
        {groups.length > 1 ? (
          <nav aria-label="Jump to anime franchise" className="flex flex-wrap items-center gap-2 border-y border-white/10 py-4">
            <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b]">
              Franchises
            </span>
            {groups.map((group) => (
              <a
                className="rounded-full border border-white/15 bg-[#12151c] px-3.5 py-1.5 text-xs font-semibold text-[#f5f3ee] transition hover:border-[#f2c85b] hover:text-[#f2c85b]"
                href={`#${group.anchor}`}
                key={group.anchor}
              >
                {group.name} <span className="ml-1 font-mono text-[10px] text-[#9aa2ae]">({group.tracks.length})</span>
              </a>
            ))}
          </nav>
        ) : null}

        {/* Franchise Grouped Tracks */}
        {groups.length > 0 ? (
          <div className="space-y-14">
            {groups.map((group) => (
              <section aria-labelledby={`franchise-${group.anchor}`} className="space-y-5" id={group.anchor} key={group.anchor}>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <p className="public-eyebrow">Anime Franchise</p>
                    <h2 className="public-heading mt-1.5 text-2xl font-bold sm:text-3xl" id={`franchise-${group.anchor}`}>
                      {group.name}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#9aa2ae]">
                    {group.tracks.length} {group.tracks.length === 1 ? "release" : "releases"}
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {group.tracks.map((track) => {
                    const {coverArtAltText} = getPublicReleaseDiscoveryMetadata(track);
                    const langs = deriveReleaseLanguages({
                      languages: track.languages,
                      lyrics_en: track.lyrics_en,
                      lyrics_fr: track.lyrics_fr,
                      lyrics_es: track.lyrics_es
                    });
                    const snippet =
                      track.seo_description?.trim() ||
                      track.meta_description?.trim() ||
                      track.public_description?.trim() ||
                      "";

                    return (
                      <Link
                        className="public-quiet-card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[rgba(242,200,91,0.45)]"
                        href={`/music/${encodeURIComponent(track.slug)}`}
                        key={track.id}
                      >
                        <div className="public-art-frame relative aspect-[4/3] w-full overflow-hidden rounded-none border-0 border-b border-white/10">
                          {track.cover_art_path ? (
                            <Image
                              alt={coverArtAltText}
                              className="object-cover transition duration-500 group-hover:scale-[1.03]"
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              src={track.cover_art_path}
                            />
                          ) : (
                            <div className="public-art-placeholder flex h-full flex-col justify-end p-5 text-left">
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f2c85b]">
                                {group.name}
                              </span>
                              <strong className="mt-2 text-2xl font-bold tracking-tight text-[#f5f3ee]">
                                {track.title}
                              </strong>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9aa2ae]">
                              {formatPublicReleaseDate(track.release_date)}
                            </span>
                            {langs.length > 0 ? (
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2c85b]">
                                {langs.join(" / ")}
                              </span>
                            ) : null}
                          </div>

                          <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#f5f3ee] group-hover:text-[#f2c85b]">
                            {track.title}
                          </h3>

                          {track.character_focus?.trim() ? (
                            <p className="mt-1 font-mono text-xs text-[#f2c85b]/90">
                              Character: {track.character_focus.trim()}
                            </p>
                          ) : null}

                          {snippet && snippet.toLowerCase() !== track.title.toLowerCase() ? (
                            <p className="mt-3 line-clamp-3 text-xs leading-6 text-[#9aa2ae]">
                              {snippet}
                            </p>
                          ) : null}

                          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#f2c85b] group-hover:text-[#ffd970]">
                            Listen, Lyrics &amp; Lore <ArrowUpRight size={14} />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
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
    </main>
  );
}
