"use client";

import {useState} from "react";
import Link from "next/link";
import {ArrowUpRight, ChevronDown, Sparkles} from "lucide-react";

type BarEntryCardProps = {
  artistNames?: string[];
  categories: Array<{id: string; name: string; slug: string}>;
  lyricExcerpt: string;
  slug: string;
  songTitle: string;
  summary: string;
  compact?: boolean;
};

export function PublicBreakingBarzCard({
  artistNames = [],
  categories,
  compact = false,
  lyricExcerpt,
  slug,
  songTitle,
  summary
}: BarEntryCardProps) {
  const [revealed, setRevealed] = useState(!compact);

  return (
    <article className="public-quiet-card group flex h-full flex-col justify-between p-5 transition duration-200 hover:border-[rgba(242,200,91,0.42)] sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f2c85b]">
            {songTitle}
          </span>
          {categories[0] ? (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#c5cbd4]">
              {categories[0].name}
            </span>
          ) : null}
        </div>

        <blockquote className="mt-4 whitespace-pre-line border-l-2 border-[#f2c85b] pl-4 text-base font-semibold leading-relaxed text-[#f5f3ee] sm:text-lg">
          &ldquo;{lyricExcerpt}&rdquo;
        </blockquote>

        {compact ? (
          <div className="mt-4">
            <button
              aria-expanded={revealed}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-[#c5cbd4] transition hover:border-[rgba(242,200,91,0.45)] hover:text-[#f2c85b]"
              onClick={() => setRevealed((open) => !open)}
              type="button"
            >
              <Sparkles size={13} />
              <span>{revealed ? "Hide bar meaning" : "Reveal the bar"}</span>
              <ChevronDown
                className={`transition-transform duration-200 ${revealed ? "rotate-180" : ""}`}
                size={13}
              />
            </button>
            {revealed ? (
              <p className="mt-3 rounded-xl border border-[rgba(242,200,91,0.2)] bg-[rgba(242,200,91,0.06)] p-3.5 text-sm leading-6 text-[#d4dae3]">
                {summary}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-[#b8c0cc]">{summary}</p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
        {artistNames.length > 0 ? (
          <span className="truncate text-xs text-[#8b94a3]">
            {artistNames.join(" · ")}
          </span>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b94a3]">
            Breaking Barz
          </span>
        )}
        <Link
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#f2c85b] transition hover:text-[#ffd970]"
          href={`/breaking-barz/${encodeURIComponent(slug)}`}
        >
          Full breakdown <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
