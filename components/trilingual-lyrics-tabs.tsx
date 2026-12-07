"use client";

import {useState} from "react";

type LanguageEntry = {
  code: "en" | "fr" | "es";
  label: string;
  langAttr: string;
  text: string;
};

type TrilingualLyricsTabsProps = {
  trackTitle: string;
  lyricsEn?: string;
  lyricsFr?: string;
  lyricsEs?: string;
};

export function TrilingualLyricsTabs({
  trackTitle,
  lyricsEn = "",
  lyricsFr = "",
  lyricsEs = ""
}: TrilingualLyricsTabsProps) {
  const allEntries: LanguageEntry[] = [
    {code: "en", label: "English", langAttr: "en", text: lyricsEn.trim()},
    {code: "fr", label: "Français", langAttr: "fr", text: lyricsFr.trim()},
    {code: "es", label: "Español", langAttr: "es", text: lyricsEs.trim()}
  ];
  const entries = allEntries.filter((entry) => Boolean(entry.text));

  const [active, setActive] = useState<"en" | "fr" | "es">(entries[0]?.code ?? "en");

  if (entries.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="trilingual-lyrics-heading"
      className="public-panel px-5 py-7 sm:px-8 sm:py-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="public-eyebrow">Official Lyrics</p>
          <h2 className="public-heading mt-2 text-2xl font-semibold" id="trilingual-lyrics-heading">
            {trackTitle} Lyrics
          </h2>
        </div>

        <div
          aria-label="Lyrics language selector"
          className="flex flex-wrap items-center gap-2"
          role="tablist"
        >
          {entries.map((entry) => {
            const isSelected = active === entry.code;
            return (
              <button
                aria-controls={`lyrics-panel-${entry.code}`}
                aria-selected={isSelected}
                className={`rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  isSelected
                    ? "border-[rgba(242,200,91,0.65)] bg-[rgba(242,200,91,0.14)] text-[#f2c85b]"
                    : "border-white/15 bg-[#12151c] text-[#b2b8c2] hover:border-white/30 hover:text-[#f5f3ee]"
                }`}
                id={`lyrics-tab-${entry.code}`}
                key={entry.code}
                onClick={() => setActive(entry.code)}
                role="tab"
                type="button"
              >
                {entry.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* All available language panels stay mounted in the DOM for full search-engine crawlability */}
      <div className="mt-6">
        {entries.map((entry) => {
          const isSelected = active === entry.code;
          return (
            <div
              aria-hidden={!isSelected}
              aria-labelledby={`lyrics-tab-${entry.code}`}
              className={isSelected ? "block" : "hidden"}
              id={`lyrics-panel-${entry.code}`}
              key={entry.code}
              lang={entry.langAttr}
              role="tabpanel"
            >
              <div className="whitespace-pre-wrap font-mono text-sm leading-8 text-[#ece7dd]">
                {entry.text}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
