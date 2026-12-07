"use client";

import Link from "next/link";
import {useMemo, useState} from "react";
import {ArrowUpRight, CheckCircle2, ExternalLink, RotateCcw, Save, Search, Sparkles} from "lucide-react";

import {
  DEFAULT_FRANCHISE_ORDER,
  KNOWN_ANIME_FRANCHISES,
  findCatalogFranchisePreset
} from "@/lib/anime-rap-catalog";
import type {AnimeRapHubSettings} from "@/lib/types";
import {cn} from "@/lib/utils";

export type AdminAnimeRapReleaseRow = {
  id: string;
  slug: string;
  title: string;
  type: string;
  release_date: string;
  is_published: boolean;
  is_anime_rap: boolean;
  anime_franchise: string;
  character_focus: string;
};

type FilterMode = "all" | "included" | "excluded" | "missing_franchise";

type AdminAnimeRapManagerProps = {
  initialSettings: AnimeRapHubSettings;
  initialReleases: AdminAnimeRapReleaseRow[];
};

const SEO_DESC_LIMIT = 160;

function parseFranchiseLines(text: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const clean = rawLine.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

export function AdminAnimeRapManager({
  initialSettings,
  initialReleases
}: AdminAnimeRapManagerProps) {
  const [settings, setSettings] = useState<AnimeRapHubSettings>(initialSettings);
  const [franchiseOrderText, setFranchiseOrderText] = useState(
    initialSettings.franchise_order.join("\n")
  );
  const [releases, setReleases] = useState<AdminAnimeRapReleaseRow[]>(initialReleases);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const parsedOrder = useMemo(
    () => parseFranchiseLines(franchiseOrderText),
    [franchiseOrderText]
  );

  const stats = useMemo(() => {
    const included = releases.filter((r) => r.is_anime_rap);
    const publishedIncluded = included.filter((r) => r.is_published);
    const missingFranchise = included.filter((r) => !r.anime_franchise.trim());
    const franchiseSet = new Set(
      included
        .map((r) => r.anime_franchise.trim())
        .filter(Boolean)
    );
    return {
      total: releases.length,
      includedCount: included.length,
      publishedIncludedCount: publishedIncluded.length,
      excludedCount: releases.length - included.length,
      missingFranchiseCount: missingFranchise.length,
      activeFranchises: Array.from(franchiseSet).sort((a, b) => a.localeCompare(b))
    };
  }, [releases]);

  const unlistedActiveFranchises = useMemo(() => {
    const orderedKeys = new Set(parsedOrder.map((name) => name.toLowerCase()));
    return stats.activeFranchises.filter((name) => !orderedKeys.has(name.toLowerCase()));
  }, [parsedOrder, stats.activeFranchises]);

  const franchiseSuggestions = useMemo(() => {
    const set = new Set<string>([...KNOWN_ANIME_FRANCHISES, ...parsedOrder, ...stats.activeFranchises]);
    return Array.from(set);
  }, [parsedOrder, stats.activeFranchises]);

  const filteredReleases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return releases.filter((row) => {
      if (filterMode === "included" && !row.is_anime_rap) return false;
      if (filterMode === "excluded" && row.is_anime_rap) return false;
      if (filterMode === "missing_franchise" && (!row.is_anime_rap || row.anime_franchise.trim())) {
        return false;
      }
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        row.slug.toLowerCase().includes(q) ||
        row.anime_franchise.toLowerCase().includes(q) ||
        row.character_focus.toLowerCase().includes(q)
      );
    });
  }, [releases, searchQuery, filterMode]);

  function updateSetting<K extends keyof AnimeRapHubSettings>(
    key: K,
    value: AnimeRapHubSettings[K]
  ) {
    setSettings((prev) => ({...prev, [key]: value}));
    setIsDirty(true);
    setStatusMessage(null);
  }

  function updateReleaseRow(
    id: string,
    patch: Partial<Pick<AdminAnimeRapReleaseRow, "is_anime_rap" | "anime_franchise" | "character_focus">>
  ) {
    setReleases((prev) =>
      prev.map((row) => (row.id === id ? {...row, ...patch} : row))
    );
    setIsDirty(true);
    setStatusMessage(null);
  }

  function appendFranchiseToOrder(name: string) {
    const next = [...parsedOrder, name];
    setFranchiseOrderText(next.join("\n"));
    setIsDirty(true);
    setStatusMessage(null);
  }

  function resetFranchiseOrder() {
    setFranchiseOrderText(DEFAULT_FRANCHISE_ORDER.join("\n"));
    setIsDirty(true);
    setStatusMessage({
      tone: "info",
      text: "Reset franchise order to the verified live catalog list. Click Save All Changes to apply."
    });
  }

  function handleAutoFillFranchises() {
    let matchedCount = 0;
    let changedCount = 0;

    setReleases((prev) =>
      prev.map((row) => {
        const preset = findCatalogFranchisePreset({
          slug: row.slug,
          title: row.title,
          type: row.type
        });
        if (!preset) return row;
        matchedCount += 1;
        const changed =
          row.is_anime_rap !== preset.isAnimeRap ||
          row.anime_franchise !== preset.animeFranchise ||
          row.character_focus !== preset.characterFocus;
        if (changed) changedCount += 1;
        return {
          ...row,
          is_anime_rap: preset.isAnimeRap,
          anime_franchise: preset.animeFranchise,
          character_focus: preset.characterFocus
        };
      })
    );

    if (changedCount > 0) {
      setIsDirty(true);
    }

    setStatusMessage({
      tone: "info",
      text:
        changedCount > 0
          ? `Matched ${matchedCount} tracks and updated ${changedCount} rows from the live catalog map. Review below and click Save All Changes.`
          : `Checked ${matchedCount} matched tracks. Everything already matches the live catalog franchise map.`
    });
  }

  async function handleSave() {
    if (settings.seo_description.trim().length > SEO_DESC_LIMIT) {
      setStatusMessage({
        tone: "error",
        text: `SEO description must be ${SEO_DESC_LIMIT} characters or fewer before saving.`
      });
      return;
    }

    setIsSaving(true);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/admin/anime-rap", {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          settings: {
            ...settings,
            franchise_order: parsedOrder
          },
          releases: releases.map((row) => ({
            id: row.id,
            is_anime_rap: row.is_anime_rap,
            anime_franchise: row.anime_franchise.trim(),
            character_focus: row.character_focus.trim()
          }))
        })
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        updatedReleasesCount?: number;
        settings?: AnimeRapHubSettings;
      };

      if (!response.ok) {
        setStatusMessage({
          tone: "error",
          text: payload.message || "Could not save Anime Rap hub changes."
        });
        return;
      }

      if (payload.settings) {
        setSettings(payload.settings);
        setFranchiseOrderText(payload.settings.franchise_order.join("\n"));
      }
      setIsDirty(false);
      setStatusMessage({
        tone: "success",
        text: `Saved /anime-rap settings and updated ${payload.updatedReleasesCount ?? 0} track ${
          payload.updatedReleasesCount === 1 ? "assignment" : "assignments"
        }. Public cache revalidated.`
      });
    } catch {
      setStatusMessage({
        tone: "error",
        text: "Network error while saving Anime Rap hub changes."
      });
    } finally {
      setIsSaving(false);
    }
  }

  const seoDescLen = settings.seo_description.length;
  const seoDescOver = seoDescLen > SEO_DESC_LIMIT;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <header className="command-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
              SEO Pillar Hub
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Anime Rap Hub Manager
            </h1>
            <p className="max-w-2xl text-sm text-secondary">
              Control the copy, SEO tags, franchise display order, and track groupings for{" "}
              <span className="font-mono text-ink">/anime-rap</span> from one screen.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="rounded-full border border-[rgba(242,200,91,0.4)] bg-brand-primary-soft px-3 py-1 font-mono text-xs font-semibold text-brand-primary">
                {stats.publishedIncludedCount} live on /anime-rap
              </span>
              <span className="rounded-full border border-edge bg-surface-elevated px-3 py-1 font-mono text-xs text-secondary">
                {stats.activeFranchises.length} franchises
              </span>
              <span className="rounded-full border border-edge bg-surface-elevated px-3 py-1 font-mono text-xs text-secondary">
                {stats.excludedCount} excluded (mainstream)
              </span>
              {stats.missingFranchiseCount > 0 ? (
                <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
                  {stats.missingFranchiseCount} missing franchise
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              className="action-button-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
              href="/anime-rap"
              rel="noreferrer"
              target="_blank"
            >
              <span>Open /anime-rap</span>
              <ExternalLink size={14} />
            </Link>

            <button
              className="action-button-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
              onClick={handleAutoFillFranchises}
              type="button"
            >
              <Sparkles size={14} className="text-brand-primary" />
              <span>Auto-Fill Live Franchises</span>
            </button>

            <button
              className="action-button-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-50"
              disabled={isSaving || seoDescOver}
              onClick={handleSave}
              type="button"
            >
              <Save size={14} />
              <span>{isSaving ? "Saving..." : isDirty ? "Save All Changes *" : "Save All Changes"}</span>
            </button>
          </div>
        </div>

        {statusMessage ? (
          <div
            className={cn(
              "mt-4 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-medium",
              statusMessage.tone === "success" &&
                "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
              statusMessage.tone === "error" &&
                "border-rose-500/40 bg-rose-500/10 text-rose-200",
              statusMessage.tone === "info" &&
                "border-[rgba(242,200,91,0.4)] bg-brand-primary-soft text-brand-primary"
            )}
            role="status"
          >
            {statusMessage.tone === "success" ? <CheckCircle2 size={15} /> : null}
            <span>{statusMessage.text}</span>
          </div>
        ) : null}
      </header>

      {/* Section 1: Page Copy, SEO Metadata & Franchise Order */}
      <section className="command-surface space-y-5 p-5 sm:p-6">
        <div className="border-b border-edge pb-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Page Settings
          </p>
          <h2 className="mt-1 text-lg font-bold text-ink">
            Hero Copy, SEO Tags &amp; Franchise Order
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="field-label">Hero Eyebrow</span>
                <input
                  className="field-input"
                  maxLength={120}
                  onChange={(e) => updateSetting("eyebrow", e.target.value)}
                  value={settings.eyebrow}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="field-label">Hero Heading (H1)</span>
                <input
                  className="field-input"
                  maxLength={140}
                  onChange={(e) => updateSetting("heading", e.target.value)}
                  value={settings.heading}
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="field-label">Editorial Intro</span>
              <textarea
                className="field-input min-h-24"
                maxLength={1000}
                onChange={(e) => updateSetting("intro", e.target.value)}
                rows={3}
                value={settings.intro}
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="field-label">SEO Title</span>
                <span className="font-mono text-[11px] text-muted">
                  {settings.seo_title.length} / 120
                </span>
              </div>
              <input
                className="field-input"
                maxLength={120}
                onChange={(e) => updateSetting("seo_title", e.target.value)}
                value={settings.seo_title}
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="field-label">SEO Meta Description</span>
                <span
                  className={cn(
                    "font-mono text-[11px] font-semibold",
                    seoDescOver ? "text-rose-400" : "text-brand-primary"
                  )}
                >
                  {seoDescLen} / {SEO_DESC_LIMIT}
                </span>
              </div>
              <textarea
                className={cn(
                  "field-input min-h-20",
                  seoDescOver && "border-rose-500/70 focus:border-rose-400"
                )}
                onChange={(e) => updateSetting("seo_description", e.target.value)}
                rows={2}
                value={settings.seo_description}
              />
            </label>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <label className="field-label" htmlFor="franchise-order-input">
                Franchise Display Order (one per line)
              </label>
              <button
                className="inline-flex items-center gap-1 font-mono text-[11px] text-secondary transition hover:text-brand-primary"
                onClick={resetFranchiseOrder}
                type="button"
              >
                <RotateCcw size={12} />
                <span>Reset default</span>
              </button>
            </div>
            <textarea
              className="field-input min-h-56 font-mono text-xs leading-6"
              id="franchise-order-input"
              onChange={(e) => {
                setFranchiseOrderText(e.target.value);
                setIsDirty(true);
                setStatusMessage(null);
              }}
              placeholder={"Naruto\nBlack Clover\nJujutsu Kaisen"}
              value={franchiseOrderText}
            />
            <p className="text-xs text-muted">
              Sections appear on <span className="font-mono text-secondary">/anime-rap</span> in this exact order. Any other franchise name appears alphabetically below, and tracks with no franchise land in &ldquo;More Anime Rap&rdquo;.
            </p>

            {unlistedActiveFranchises.length > 0 ? (
              <div className="space-y-2 rounded-lg border border-edge bg-input p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  Active Franchises Not In Order List Yet
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {unlistedActiveFranchises.map((name) => (
                    <button
                      className="rounded-full border border-edge bg-surface-elevated px-2.5 py-1 text-xs text-ink transition hover:border-brand-primary hover:text-brand-primary"
                      key={name}
                      onClick={() => appendFranchiseToOrder(name)}
                      type="button"
                    >
                      + {name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Section 2: Track Franchise & Character Assignment Table */}
      <section className="command-surface space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-edge pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Catalog Mapping
            </p>
            <h2 className="mt-1 text-lg font-bold text-ink">
              Track Franchises &amp; Hub Visibility
            </h2>
            <p className="mt-1 text-xs text-muted">
              Toggle which releases appear on <span className="font-mono text-secondary">/anime-rap</span> and assign each track&apos;s anime franchise and character focus.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                size={14}
              />
              <input
                className="field-input w-56 py-1.5 pl-8 pr-3 text-xs"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tracks or franchises..."
                value={searchQuery}
              />
            </div>

            {(
              [
                {key: "all", label: `All (${stats.total})`},
                {key: "included", label: `On Hub (${stats.includedCount})`},
                {key: "excluded", label: `Excluded (${stats.excludedCount})`},
                {key: "missing_franchise", label: `No Franchise (${stats.missingFranchiseCount})`}
              ] as Array<{key: FilterMode; label: string}>
            ).map((pill) => (
              <button
                className={cn(
                  "rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition",
                  filterMode === pill.key
                    ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                    : "border-edge bg-surface-elevated text-secondary hover:border-edge-strong hover:text-ink"
                )}
                key={pill.key}
                onClick={() => setFilterMode(pill.key)}
                type="button"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <datalist id="anime-franchise-options">
          {franchiseSuggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <th className="w-24 py-2.5 pr-3">On Hub</th>
                <th className="py-2.5 pr-4">Release</th>
                <th className="w-60 py-2.5 pr-3">Anime Franchise</th>
                <th className="w-64 py-2.5 pr-3">Character Focus</th>
                <th className="w-24 py-2.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge/60">
              {filteredReleases.map((row) => (
                <tr
                  className={cn(
                    "transition hover:bg-white/[0.02]",
                    !row.is_anime_rap && "opacity-65"
                  )}
                  key={row.id}
                >
                  <td className="py-3 pr-3 align-middle">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input
                        checked={row.is_anime_rap}
                        className="h-4 w-4 accent-[#f2c85b]"
                        onChange={(e) =>
                          updateReleaseRow(row.id, {is_anime_rap: e.target.checked})
                        }
                        type="checkbox"
                      />
                      <span className="font-mono text-[11px] text-secondary">
                        {row.is_anime_rap ? "Yes" : "No"}
                      </span>
                    </label>
                  </td>

                  <td className="py-3 pr-4 align-middle">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-ink">{row.title}</span>
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 font-mono text-[10px] uppercase",
                          row.is_published
                            ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border border-edge bg-input text-muted"
                        )}
                      >
                        {row.is_published ? "Live" : "Draft"}
                      </span>
                      <span className="rounded border border-edge bg-input px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                        {row.type}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      /music/{row.slug}
                      {row.release_date ? ` · ${row.release_date}` : ""}
                    </p>
                  </td>

                  <td className="py-3 pr-3 align-middle">
                    <input
                      className="field-input py-1.5 text-xs"
                      list="anime-franchise-options"
                      maxLength={120}
                      onChange={(e) =>
                        updateReleaseRow(row.id, {anime_franchise: e.target.value})
                      }
                      placeholder={row.is_anime_rap ? "e.g. Black Clover" : "Excluded"}
                      value={row.anime_franchise}
                    />
                  </td>

                  <td className="py-3 pr-3 align-middle">
                    <input
                      className="field-input py-1.5 text-xs"
                      maxLength={160}
                      onChange={(e) =>
                        updateReleaseRow(row.id, {character_focus: e.target.value})
                      }
                      placeholder={row.is_anime_rap ? "e.g. Yami Sukehiro" : ""}
                      value={row.character_focus}
                    />
                  </td>

                  <td className="py-3 text-right align-middle">
                    <Link
                      className="inline-flex items-center gap-1 font-mono text-xs text-brand-primary transition hover:text-[#ffd970]"
                      href={`/admin/releases/${row.id}`}
                    >
                      <span>Edit</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredReleases.length === 0 ? (
                <tr>
                  <td className="py-8 text-center text-xs text-muted" colSpan={5}>
                    No releases match this filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        {isDirty ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-edge pt-4">
            <p className="font-mono text-xs text-brand-primary">
              You have unsaved Anime Rap hub changes.
            </p>
            <button
              className="action-button-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-50"
              disabled={isSaving || seoDescOver}
              onClick={handleSave}
              type="button"
            >
              <Save size={14} />
              <span>{isSaving ? "Saving..." : "Save All Changes"}</span>
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
