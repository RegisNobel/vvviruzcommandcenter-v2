"use client";

import {useDeferredValue, useMemo, useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight, Search, X} from "lucide-react";

import {PublicPreviewButton} from "@/components/public-quick-preview";

export type AnimeRapTrackCard = {
  id: string;
  slug: string;
  title: string;
  franchise: string;
  characterFocus: string;
  releaseDateLabel: string;
  coverArtPath: string;
  coverArtAltText: string;
  languages: string[];
  snippet: string;
  spotifyUrl: string;
  appleMusicUrl: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  featuredVideoUrl: string;
};

export type AnimeRapFranchiseGroup = {
  name: string;
  anchor: string;
  tracks: AnimeRapTrackCard[];
};

export function PublicAnimeRapCatalog({
  groups
}: {
  groups: AnimeRapFranchiseGroup[];
}) {
  const [selectedFranchise, setSelectedFranchise] = useState<string>("all");
  const [searchValue, setSearchValue] = useState("");
  const deferredSearch = useDeferredValue(searchValue.trim().toLowerCase());

  const totalCount = useMemo(
    () => groups.reduce((sum, group) => sum + group.tracks.length, 0),
    [groups]
  );

  const visibleGroups = useMemo(() => {
    return groups
      .filter((group) => selectedFranchise === "all" || group.anchor === selectedFranchise)
      .map((group) => ({
        ...group,
        tracks: deferredSearch
          ? group.tracks.filter((track) =>
              [
                track.title,
                track.franchise,
                track.characterFocus,
                track.snippet,
                ...track.languages
              ]
                .join(" ")
                .toLowerCase()
                .includes(deferredSearch)
            )
          : group.tracks
      }))
      .filter((group) => group.tracks.length > 0);
  }, [deferredSearch, groups, selectedFranchise]);

  const visibleCount = useMemo(
    () => visibleGroups.reduce((sum, group) => sum + group.tracks.length, 0),
    [visibleGroups]
  );

  return (
    <div className="space-y-10">
      {/* Interactive Franchise Filter + Search Bar */}
      <div className="public-panel space-y-4 px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative flex-1">
            <span className="sr-only">Search anime rap tracks by character, anime, or title</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b94a3]"
              size={16}
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-[#0b0d12] py-2.5 pl-11 pr-10 text-sm text-[#f5f3ee] outline-none transition placeholder:text-[#6f7887] focus:border-[rgba(242,200,91,0.65)] focus:ring-2 focus:ring-[rgba(242,200,91,0.14)]"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search character, anime franchise, or track title..."
              value={searchValue}
            />
            {searchValue ? (
              <button
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8b94a3] hover:text-[#f5f3ee]"
                onClick={() => setSearchValue("")}
                type="button"
              >
                <X size={15} />
              </button>
            ) : null}
          </label>
          <span className="shrink-0 font-mono text-xs text-[#8b94a3]">
            Showing <strong className="text-[#f5f3ee]">{visibleCount}</strong> of {totalCount}
          </span>
        </div>

        {groups.length > 1 ? (
          <nav
            aria-label="Filter by anime franchise"
            className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5"
          >
            <button
              className={`public-filter-chip text-xs ${
                selectedFranchise === "all" ? "public-filter-chip-active" : ""
              }`}
              onClick={() => setSelectedFranchise("all")}
              type="button"
            >
              All Franchises ({totalCount})
            </button>
            {groups.map((group) => (
              <button
                className={`public-filter-chip text-xs ${
                  selectedFranchise === group.anchor ? "public-filter-chip-active" : ""
                }`}
                key={group.anchor}
                onClick={() => setSelectedFranchise(group.anchor)}
                type="button"
              >
                {group.name}
                <span className="ml-1.5 font-mono text-[10px] opacity-75">
                  {group.tracks.length}
                </span>
              </button>
            ))}
          </nav>
        ) : null}
      </div>

      {/* Franchise Groups */}
      {visibleGroups.length > 0 ? (
        <div className="space-y-14">
          {visibleGroups.map((group) => (
            <section
              aria-labelledby={`franchise-${group.anchor}`}
              className="space-y-5"
              id={group.anchor}
              key={group.anchor}
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div>
                  <p className="public-eyebrow">Anime Franchise</p>
                  <h2
                    className="public-heading mt-1.5 text-2xl font-bold sm:text-3xl"
                    id={`franchise-${group.anchor}`}
                  >
                    {group.name}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#8b94a3]">
                  {group.tracks.length} {group.tracks.length === 1 ? "release" : "releases"}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.tracks.map((track) => (
                  <article
                    className="public-release-card group"
                    key={track.id}
                  >
                    <div className="relative">
                      <Link
                        className="block"
                        href={`/music/${encodeURIComponent(track.slug)}`}
                      >
                        <div className="public-art-frame relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08]">
                          {track.coverArtPath ? (
                            <Image
                              alt={track.coverArtAltText}
                              className="object-cover transition duration-500 group-hover:scale-[1.03]"
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              src={track.coverArtPath}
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
                      </Link>
                      <div className="absolute bottom-3 right-3 z-10">
                        <PublicPreviewButton
                          compact
                          track={{
                            appleMusicUrl: track.appleMusicUrl,
                            coverArtPath: track.coverArtPath,
                            featuredVideoUrl: track.featuredVideoUrl,
                            slug: track.slug,
                            spotifyUrl: track.spotifyUrl,
                            subtitle: [group.name, track.characterFocus].filter(Boolean).join(" · "),
                            title: track.title,
                            youtubeUrl: track.youtubeUrl,
                            youtubeVideoId: track.youtubeVideoId
                          }}
                        />
                      </div>
                    </div>

                    <Link
                      className="flex flex-1 flex-col p-5"
                      href={`/music/${encodeURIComponent(track.slug)}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b94a3]">
                          {track.releaseDateLabel}
                        </span>
                        {track.languages.length > 0 ? (
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2c85b]">
                            {track.languages.join(" / ")}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#f5f3ee] transition group-hover:text-[#f2c85b]">
                        {track.title}
                      </h3>

                      {track.characterFocus ? (
                        <p className="mt-1 font-mono text-xs text-[#f2c85b]/90">
                          Character: {track.characterFocus}
                        </p>
                      ) : null}

                      {track.snippet && track.snippet.toLowerCase() !== track.title.toLowerCase() ? (
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#9aa2ae]">
                          {track.snippet}
                        </p>
                      ) : null}

                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#f2c85b] group-hover:text-[#ffd970]">
                        Listen, Lyrics &amp; Lore <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="public-panel px-6 py-12 text-center">
          <h2 className="text-xl font-bold text-[#f5f3ee]">No matching anime rap tracks</h2>
          <p className="mt-2 text-sm text-[#9aa2ae]">
            Try clearing your search or selecting another franchise.
          </p>
          <button
            className="public-action-secondary mt-5"
            onClick={() => {
              setSearchValue("");
              setSelectedFranchise("all");
            }}
            type="button"
          >
            Reset filters
          </button>
        </section>
      )}
    </div>
  );
}
