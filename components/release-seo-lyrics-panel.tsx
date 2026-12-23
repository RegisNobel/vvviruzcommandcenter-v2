"use client";

import {useState} from "react";
import {Plus, Sparkles, Trash2} from "lucide-react";

import type {FeaturedArtistCredit} from "@/lib/types";
import {buildSuggestedSeoSlug, extractYouTubeVideoId} from "@/lib/release-seo";

export type ReleaseSeoLyricsValues = {
  slug: string;
  anime_franchise: string;
  character_focus: string;
  seo_title: string;
  seo_description: string;
  youtube_video_id: string;
  lyrics_en: string;
  lyrics_fr: string;
  lyrics_es: string;
  lore_breakdown: string;
  featured_artists: FeaturedArtistCredit[];
  is_anime_rap: boolean;
};

type ReleaseSeoLyricsPanelProps = {
  title: string;
  values: ReleaseSeoLyricsValues;
  onChange: (patch: Partial<ReleaseSeoLyricsValues>) => void;
};

const SEO_DESC_MAX = 160;

export function ReleaseSeoLyricsPanel({
  title,
  values,
  onChange
}: ReleaseSeoLyricsPanelProps) {
  const [lyricTab, setLyricTab] = useState<"en" | "fr" | "es">("en");
  const descLen = values.seo_description.length;
  const descOver = descLen > SEO_DESC_MAX;
  const extractedVideoId = extractYouTubeVideoId(values.youtube_video_id);

  function updateArtist(index: number, patch: Partial<FeaturedArtistCredit>) {
    const next = values.featured_artists.map((artist, i) =>
      i === index ? {...artist, ...patch} : artist
    );
    onChange({featured_artists: next});
  }

  function addArtist() {
    if (values.featured_artists.length >= 12) return;
    onChange({featured_artists: [...values.featured_artists, {name: "", url: ""}]});
  }

  function removeArtist(index: number) {
    onChange({
      featured_artists: values.featured_artists.filter((_, i) => i !== index)
    });
  }

  return (
    <section className="rounded-xl border border-[rgba(242,200,91,0.24)] bg-surface-elevated p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
            SEO &amp; Lyrics
          </p>
          <h3 className="mt-1 text-lg font-bold text-ink">
            Anime Rap Metadata, Trilingual Lyrics &amp; Lore
          </h3>
          <p className="mt-1 text-xs text-muted">
            Powers `/music/[slug]` metadata, JSON-LD (`MusicRecording` + `VideoObject`), optional translation tabs, and the `/anime-rap` pillar hub.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-edge bg-input px-3.5 py-2 text-xs font-semibold text-ink">
          <input
            checked={values.is_anime_rap}
            className="h-4 w-4 accent-[#f2c85b]"
            onChange={(event) => onChange({is_anime_rap: event.target.checked})}
            type="checkbox"
          />
          <span>Include on `/anime-rap` hub</span>
        </label>
      </div>

      {/* Slug + Anime Entity Fields */}
      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-1.5">
          <span className="field-label">Anime Franchise</span>
          <input
            className="field-input"
            onChange={(event) => onChange({anime_franchise: event.target.value})}
            placeholder="e.g., Black Clover, Naruto, Jujutsu Kaisen"
            value={values.anime_franchise}
          />
        </label>

        <label className="space-y-1.5">
          <span className="field-label">Character Focus</span>
          <input
            className="field-input"
            onChange={(event) => onChange({character_focus: event.target.value})}
            placeholder="e.g., Yami Sukehiro, Nagato / Pain"
            value={values.character_focus}
          />
        </label>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="field-label">URL Slug</span>
            <button
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-primary hover:underline"
              onClick={() =>
                onChange({
                  slug: buildSuggestedSeoSlug(title || "untitled", {
                    characterFocus: values.character_focus,
                    animeFranchise: values.anime_franchise
                  })
                })
              }
              type="button"
            >
              <Sparkles size={11} /> Auto-generate
            </button>
          </div>
          <input
            className="field-input font-mono text-xs"
            onChange={(event) => onChange({slug: event.target.value})}
            placeholder="no-limits-yami-rap"
            value={values.slug}
          />
        </div>
      </div>

      {/* SEO Title, SEO Description with live counter, YouTube Video ID */}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1.5">
          <span className="field-label">SEO Title (Optional Override)</span>
          <input
            className="field-input"
            onChange={(event) => onChange({seo_title: event.target.value})}
            placeholder={
              values.character_focus
                ? `${title || "Track"} (${values.character_focus} Anime Rap) | vvviruz`
                : `${title || "Track"} | vvviruz`
            }
            value={values.seo_title}
          />
        </label>

        <label className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="field-label">YouTube Video ID</span>
            {extractedVideoId ? (
              <span className="font-mono text-[10px] text-status-success-text">
                ID: {extractedVideoId}
              </span>
            ) : null}
          </div>
          <input
            className="field-input font-mono text-xs"
            onChange={(event) => onChange({youtube_video_id: event.target.value})}
            placeholder="11-char ID or full YouTube URL"
            value={values.youtube_video_id}
          />
        </label>

        <label className="space-y-1.5 md:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <span className="field-label">SEO Description (Max 160 chars)</span>
            <span
              className={`font-mono text-xs font-semibold ${
                descOver
                  ? "text-status-danger-text"
                  : descLen >= 135
                    ? "text-brand-primary"
                    : "text-muted"
              }`}
            >
              {descLen} / {SEO_DESC_MAX}
            </span>
          </div>
          <textarea
            className="field-input min-h-[76px]"
            maxLength={220}
            onChange={(event) => onChange({seo_description: event.target.value})}
            placeholder="Concise search snippet mentioning the anime character, vibe, and trilingual rap style..."
            value={values.seo_description}
          />
          {descOver ? (
            <p className="text-xs text-status-danger-text">
              Trim to 160 characters or fewer so Google does not truncate the snippet.
            </p>
          ) : null}
        </label>
      </div>

      {/* Featured Artists Credits */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="field-label">Featured Artists (Credits &amp; Backlinks)</span>
          <button
            className="action-button-secondary !px-3 !py-1.5 text-xs"
            onClick={addArtist}
            type="button"
          >
            <Plus size={13} /> Add Artist
          </button>
        </div>
        {values.featured_artists.length > 0 ? (
          <div className="space-y-2">
            {values.featured_artists.map((artist, index) => (
              <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]" key={index}>
                <input
                  className="field-input text-xs"
                  onChange={(event) => updateArtist(index, {name: event.target.value})}
                  placeholder="Artist name (e.g., Drew Jackson)"
                  value={artist.name}
                />
                <input
                  className="field-input font-mono text-xs"
                  onChange={(event) => updateArtist(index, {url: event.target.value})}
                  placeholder="Profile / Spotify / X URL (optional)"
                  value={artist.url ?? ""}
                />
                <button
                  aria-label="Remove featured artist"
                  className="action-button-danger !px-3 !py-2 text-xs"
                  onClick={() => removeArtist(index)}
                  type="button"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted">No structured featured artist links added yet.</p>
        )}
      </div>

        {/* Optional Language Translations */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="field-label">Optional Language Translations (EN / FR / ES)</span>
            <p className="mt-1 text-xs text-muted">
              Shown as optional translation tabs beside your canonical track lyrics. Never overrides your main lyrics or Breaking Barz annotations.
            </p>
          </div>
          <div className="flex items-center gap-1.5" role="tablist">
            {(
              [
                ["en", "English", Boolean(values.lyrics_en.trim())],
                ["fr", "Français", Boolean(values.lyrics_fr.trim())],
                ["es", "Español", Boolean(values.lyrics_es.trim())]
              ] as const
            ).map(([code, label, filled]) => (
              <button
                aria-selected={lyricTab === code}
                className={`rounded-md border px-3 py-1 text-xs font-semibold transition ${
                  lyricTab === code
                    ? "border-[rgba(242,200,91,0.55)] bg-brand-primary-soft text-brand-primary"
                    : "border-edge bg-input text-secondary hover:text-ink"
                }`}
                key={code}
                onClick={() => setLyricTab(code)}
                role="tab"
                type="button"
              >
                {label} {filled ? "●" : ""}
              </button>
            ))}
          </div>
        </div>

        <textarea
          className={lyricTab === "en" ? "field-input min-h-[160px] font-mono text-xs" : "hidden"}
          onChange={(event) => onChange({lyrics_en: event.target.value})}
          placeholder="English lyrics..."
          value={values.lyrics_en}
        />
        <textarea
          className={lyricTab === "fr" ? "field-input min-h-[160px] font-mono text-xs" : "hidden"}
          onChange={(event) => onChange({lyrics_fr: event.target.value})}
          placeholder="Paroles en français..."
          value={values.lyrics_fr}
        />
        <textarea
          className={lyricTab === "es" ? "field-input min-h-[160px] font-mono text-xs" : "hidden"}
          onChange={(event) => onChange({lyrics_es: event.target.value})}
          placeholder="Letras en español..."
          value={values.lyrics_es}
        />
      </div>

      {/* Lore & Bars Breakdown */}
      <label className="block space-y-1.5">
        <span className="field-label">Lore &amp; Bars Breakdown (Markdown / Plain Text)</span>
        <textarea
          className="field-input min-h-[120px] text-sm"
          onChange={(event) => onChange({lore_breakdown: event.target.value})}
          placeholder="Explain the anime lore references, wordplay, and double meanings behind the track..."
          value={values.lore_breakdown}
        />
      </label>
    </section>
  );
}
