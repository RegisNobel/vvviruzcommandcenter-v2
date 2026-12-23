"use client";

import {useDeferredValue, useMemo, useState} from "react";
import {Search, SlidersHorizontal, X} from "lucide-react";

import type {PublicReleaseRecord} from "@/lib/types";
import {deriveReleaseLanguages} from "@/lib/release-seo";

import {PublicReleaseCard} from "@/components/public-release-card";

type PublicMusicLibraryProps = {
  emptyText: string;
  fallbackText: string;
  platformLabels: {
    apple_music: string;
    spotify: string;
    youtube: string;
  };
  releases: PublicReleaseRecord[];
  searchEmptyText: string;
  searchLabel: string;
  searchPlaceholder: string;
};

type QuickFilter = "all" | "anime" | "multilingual" | "collabs";
type SortMode = "newest" | "az";

function matchesSearch(release: PublicReleaseRecord, query: string) {
  if (!query) return true;

  return [
    release.title,
    release.type,
    release.anime_franchise,
    release.character_focus,
    release.public_description,
    release.inspiration_context,
    release.public_long_description,
    release.collaborator_name,
    ...release.categories.map((category) => category.name),
    release.release_date
  ]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export function PublicMusicLibrary({
  emptyText,
  fallbackText,
  platformLabels,
  releases,
  searchEmptyText,
  searchLabel,
  searchPlaceholder
}: PublicMusicLibraryProps) {
  const [searchValue, setSearchValue] = useState("");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const deferredSearchValue = useDeferredValue(searchValue);
  const normalizedSearchValue = deferredSearchValue.trim().toLowerCase();

  const filteredReleases = useMemo(() => {
    const list = releases.filter((release) => {
      if (!matchesSearch(release, normalizedSearchValue)) return false;

      if (quickFilter === "anime") {
        return Boolean(release.is_anime_rap || release.type === "nerdcore" || release.anime_franchise?.trim());
      }
      if (quickFilter === "multilingual") {
        const langs = deriveReleaseLanguages({
          languages: release.languages,
          lyrics_en: release.lyrics_en,
          lyrics_fr: release.lyrics_fr,
          lyrics_es: release.lyrics_es
        });
        return langs.length > 1 || release.categories.some((c) => c.slug.includes("switch"));
      }
      if (quickFilter === "collabs") {
        return Boolean(
          (release.collaborator && release.collaborator_name.trim()) ||
            (release.featured_artists && release.featured_artists.length > 0)
        );
      }
      return true;
    });

    if (sortMode === "az") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [normalizedSearchValue, quickFilter, releases, sortMode]);

  const filterChips: Array<{key: QuickFilter; label: string}> = [
    {key: "all", label: "All Tracks"},
    {key: "anime", label: "Anime & Nerdcore"},
    {key: "multilingual", label: "Multilingual"},
    {key: "collabs", label: "Collabs"}
  ];

  const hasActiveFilters = Boolean(searchValue.trim()) || quickFilter !== "all";

  return (
    <section className="space-y-7">
      <div className="public-panel space-y-4 px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex-1">
            <span className="sr-only">{searchLabel}</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b94a3]"
              size={16}
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-[#0b0d12] py-3 pl-11 pr-10 text-sm text-[#f5f3ee] outline-none transition placeholder:text-[#6f7887] focus:border-[rgba(242,200,91,0.65)] focus:ring-2 focus:ring-[rgba(242,200,91,0.14)]"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder={searchPlaceholder}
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

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="hidden text-[#8b94a3] sm:block" size={14} />
            <div className="inline-flex rounded-xl border border-white/10 bg-[#0b0d12] p-1 text-xs font-semibold">
              <button
                className={`rounded-lg px-3 py-1.5 transition ${
                  sortMode === "newest"
                    ? "bg-[#f2c85b] text-[#07080a]"
                    : "text-[#8b94a3] hover:text-[#f5f3ee]"
                }`}
                onClick={() => setSortMode("newest")}
                type="button"
              >
                Newest
              </button>
              <button
                className={`rounded-lg px-3 py-1.5 transition ${
                  sortMode === "az"
                    ? "bg-[#f2c85b] text-[#07080a]"
                    : "text-[#8b94a3] hover:text-[#f5f3ee]"
                }`}
                onClick={() => setSortMode("az")}
                type="button"
              >
                A–Z
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {filterChips.map((chip) => (
              <button
                className={`public-filter-chip text-xs ${
                  quickFilter === chip.key ? "public-filter-chip-active" : ""
                }`}
                key={chip.key}
                onClick={() => setQuickFilter(chip.key)}
                type="button"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-[#8b94a3]">
            <span>
              Showing <strong className="text-[#f5f3ee]">{filteredReleases.length}</strong> of {releases.length}
            </span>
            {hasActiveFilters ? (
              <button
                className="font-semibold text-[#f2c85b] hover:text-[#ffd970]"
                onClick={() => {
                  setSearchValue("");
                  setQuickFilter("all");
                }}
                type="button"
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {releases.length > 0 && filteredReleases.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredReleases.map((release, index) => (
            <PublicReleaseCard
              fallbackText={fallbackText}
              key={release.id}
              platformLabels={platformLabels}
              priority={index < 3}
              release={release}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#101319] px-5 py-10 text-center text-sm leading-7 text-[#9aa2ae]">
          <p>{releases.length === 0 ? emptyText : searchEmptyText}</p>
          {hasActiveFilters ? (
            <button
              className="public-action-secondary mt-4"
              onClick={() => {
                setSearchValue("");
                setQuickFilter("all");
              }}
              type="button"
            >
              Show all tracks
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
