"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type RefObject
} from "react";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {ArrowLeft, ArrowRight, BookOpen, Check, Link2, Sparkles, X} from "lucide-react";

import {parseCanonicalLyrics} from "@/lib/lyrics";
import type {PublicReleaseAnnotation} from "@/lib/types";

type TranslationEntry = {
  code: "en" | "fr" | "es";
  label: string;
  langAttr: string;
  text: string;
};

function annotationTypeLabel(value: string) {
  const labels: Record<string, string> = {
    punchline: "Punchline",
    double_meaning: "Double Meaning",
    metaphor_wordplay: "Metaphor / Wordplay",
    anime_reference: "Anime Reference",
    game_reference: "Game Reference",
    character_lore: "Character Lore",
    language_translation: "Language / Translation",
    personal_context: "Personal Context",
    production_detail: "Production Detail",
    sample: "Sample",
    collaborator_note: "Collaborator Note",
    lyric_note: "Lyric Note",
    reference: "Reference",
    story: "Story Context",
    language: "Language Note"
  };
  return labels[value] ?? value.replaceAll("_", " ");
}

function confidenceLabel(value: string) {
  const labels: Record<string, string> = {
    verified: "Verified",
    official_context: "Artist Commentary",
    interpretive: "Interpretation",
    needs_review: "Context Note"
  };
  return labels[value] ?? "Context Note";
}

function trackAnnotationEvent(input: {
  eventType:
    | "breaking_barz_summary_view"
    | "breaking_barz_open"
    | "breaking_barz_next"
    | "breaking_barz_previous"
    | "breaking_barz_reference_click";
  releaseId: string;
  annotationId: string;
  interactionSource: string;
}) {
  const body = JSON.stringify({
    eventType: input.eventType,
    page: "release",
    eventId: crypto.randomUUID(),
    path: window.location.pathname + window.location.search,
    releaseId: input.releaseId,
    contentType: "release_annotation",
    contentId: input.annotationId,
    interactionSource: input.interactionSource
  });
  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/analytics/track",
      new Blob([body], {type: "application/json"})
    );
  } else {
    void fetch("/api/analytics/track", {
      method: "POST",
      headers: {"content-type": "application/json"},
      body,
      keepalive: true
    });
  }
}

function AnnotationPanel({
  annotation,
  index,
  total,
  onClose,
  onNavigate,
  releaseId,
  headingRef
}: {
  annotation: PublicReleaseAnnotation;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (offset: -1 | 1) => void;
  releaseId: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopyBarLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  }

  return (
    <article className="public-panel border-[rgba(242,200,91,0.3)] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="public-eyebrow flex items-center gap-1.5">
            <Sparkles aria-hidden="true" size={12} />
            Breaking Barz
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9fb0c7]">
            {annotationTypeLabel(annotation.type)} / {confidenceLabel(annotation.confidence)} / {index + 1} of {total}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            aria-label="Copy link to this bar breakdown"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold text-[#c3c8d1] transition hover:border-[rgba(242,200,91,0.45)] hover:text-[#f2c85b]"
            onClick={() => void handleCopyBarLink()}
            type="button"
          >
            {copied ? <Check size={14} /> : <Link2 size={14} />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Share"}</span>
          </button>
          <button
            aria-label="Close Breaking Barz explanation"
            className="rounded-lg border border-white/10 p-2 text-[#aeb6c0] transition hover:border-white/25 hover:text-white"
            onClick={onClose}
            type="button"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <h3
        className="public-heading mt-5 text-2xl font-semibold focus:outline-none"
        ref={headingRef}
        tabIndex={-1}
      >
        {annotation.title}
      </h3>
      <blockquote className="mt-4 whitespace-pre-wrap border-l-2 border-[#f2c85b]/70 pl-4 text-sm italic leading-7 text-[#f5f3ee]">
        {annotation.lyric_excerpt}
      </blockquote>
      <p className="mt-5 whitespace-pre-wrap text-[15px] leading-7 text-[#c5cbd4]">
        {annotation.explanation}
      </p>
      {annotation.sources.length ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {annotation.sources.map((source) => (
            <a
              className="text-xs font-semibold text-[#f2c85b] underline-offset-4 hover:underline"
              href={source.url}
              key={`${source.label}:${source.url}`}
              onClick={() =>
                trackAnnotationEvent({
                  eventType: "breaking_barz_reference_click",
                  releaseId,
                  annotationId: annotation.id,
                  interactionSource: "reference_link"
                })
              }
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.label}
            </a>
          ))}
        </div>
      ) : null}
      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
        <button
          className="public-action-secondary justify-center disabled:opacity-40"
          disabled={index === 0}
          onClick={() => onNavigate(-1)}
          type="button"
        >
          <ArrowLeft size={15} />
          Previous
        </button>
        <button
          className="public-action-secondary justify-center disabled:opacity-40"
          disabled={index === total - 1}
          onClick={() => onNavigate(1)}
          type="button"
        >
          Next
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}

export function BreakingBarzExperience({
  annotations,
  loreBreakdown = "",
  lyrics,
  lyricsHeading,
  rail,
  releaseId,
  releaseTitle,
  translations
}: {
  annotations: PublicReleaseAnnotation[];
  loreBreakdown?: string;
  lyrics: string;
  lyricsHeading: string;
  rail: ReactNode;
  releaseId: string;
  releaseTitle: string;
  translations?: {
    en?: string;
    fr?: string;
    es?: string;
  };
}) {
  const canonicalLyrics = lyrics.trim();
  const document = useMemo(() => parseCanonicalLyrics(canonicalLyrics), [canonicalLyrics]);
  const translationEntries = useMemo<TranslationEntry[]>(() => {
    const raw: TranslationEntry[] = [
      {code: "en", label: "English", langAttr: "en", text: (translations?.en ?? "").trim()},
      {code: "fr", label: "Français", langAttr: "fr", text: (translations?.fr ?? "").trim()},
      {code: "es", label: "Español", langAttr: "es", text: (translations?.es ?? "").trim()}
    ];
    return raw.filter((entry) => Boolean(entry.text));
  }, [translations?.en, translations?.fr, translations?.es]);

  const hasOriginal = Boolean(canonicalLyrics);
  const availableTabs = useMemo(() => {
    const list: Array<{code: "original" | "en" | "fr" | "es"; label: string}> = [];
    if (hasOriginal) {
      list.push({code: "original", label: "Original"});
    }
    for (const entry of translationEntries) {
      list.push({code: entry.code, label: entry.label});
    }
    return list;
  }, [hasOriginal, translationEntries]);

  const [activeTab, setActiveTab] = useState<"original" | "en" | "fr" | "es">(
    hasOriginal ? "original" : (translationEntries[0]?.code ?? "original")
  );

  const ordered = useMemo(
    () =>
      [...annotations].sort(
        (left, right) =>
          left.section_key.localeCompare(right.section_key) ||
          left.section_occurrence - right.section_occurrence ||
          left.start_line_index - right.start_line_index
      ),
    [annotations]
  );
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const selectedId = searchParams.get("bar") ?? "";
  const selectedIndex = ordered.findIndex((annotation) => annotation.id === selectedId);
  const selected = selectedIndex >= 0 ? ordered[selectedIndex] : null;
  const [summaryId, setSummaryId] = useState("");
  const summaryTimer = useRef<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const markerRefs = useRef(new Map<string, HTMLButtonElement>());
  const lastOpened = useRef("");

  function annotationForLine(
    sectionKey: string,
    sectionOccurrence: number,
    lineIndex: number
  ) {
    return ordered.find(
      (annotation) =>
        annotation.section_key === sectionKey &&
        annotation.section_occurrence === sectionOccurrence &&
        lineIndex >= annotation.start_line_index &&
        lineIndex <= annotation.end_line_index
    );
  }
  function updateBar(id: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (id) next.set("bar", id);
    else next.delete("bar");
    router.push(`${pathname}${next.size ? `?${next.toString()}` : ""}`, {scroll: false});
  }
  function open(annotation: PublicReleaseAnnotation, source: string) {
    stopSummary();
    if (hasOriginal && activeTab !== "original") {
      setActiveTab("original");
    }
    lastOpened.current = annotation.id;
    updateBar(annotation.id);
    trackAnnotationEvent({
      eventType: "breaking_barz_open",
      releaseId,
      annotationId: annotation.id,
      interactionSource: source
    });
  }
  function close() {
    updateBar("");
    window.setTimeout(
      () => markerRefs.current.get(lastOpened.current)?.focus({preventScroll: true}),
      0
    );
  }
  function navigate(offset: -1 | 1) {
    const next = ordered[selectedIndex + offset];
    if (!next) return;
    updateBar(next.id);
    trackAnnotationEvent({
      eventType: offset === 1 ? "breaking_barz_next" : "breaking_barz_previous",
      releaseId,
      annotationId: next.id,
      interactionSource: offset === 1 ? "next" : "previous"
    });
    const marker = markerRefs.current.get(next.id);
    window.setTimeout(
      () =>
        marker?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "center"
        }),
      0
    );
  }
  function startSummary(annotation: PublicReleaseAnnotation) {
    if (summaryTimer.current) window.clearTimeout(summaryTimer.current);
    setSummaryId(annotation.id);
    summaryTimer.current = window.setTimeout(() => {
      const key = `breaking-barz-summary:${annotation.id}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        trackAnnotationEvent({
          eventType: "breaking_barz_summary_view",
          releaseId,
          annotationId: annotation.id,
          interactionSource: "summary"
        });
      }
    }, 500);
  }
  function stopSummary() {
    if (summaryTimer.current) window.clearTimeout(summaryTimer.current);
    summaryTimer.current = null;
    setSummaryId("");
  }
  function handleTextClick(
    event: MouseEvent<HTMLDivElement>,
    annotation: PublicReleaseAnnotation
  ) {
    if (window.getSelection()?.toString().trim()) return;
    event.preventDefault();
    open(annotation, "lyrics_click");
  }

  useEffect(() => {
    if (selected) {
      if (hasOriginal && activeTab !== "original") {
        setActiveTab("original");
      }
      window.setTimeout(() => headingRef.current?.focus({preventScroll: true}), 0);
    }
  }, [selected, hasOriginal, activeTab]);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  useEffect(
    () => () => {
      if (summaryTimer.current) window.clearTimeout(summaryTimer.current);
    },
    []
  );

  const hasRail = Boolean(rail) || annotations.length > 0;
  const trimmedLore = loreBreakdown.trim();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="public-eyebrow">Official Lyrics</p>
          <h2
            className="public-heading mt-2 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl"
            id="release-lyrics-heading"
          >
            {lyricsHeading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {availableTabs.length > 1 ? (
            <div
              aria-label="Lyrics version and translations"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0e1015] p-1"
              role="tablist"
            >
              {availableTabs.map((tab) => {
                const isSelected = activeTab === tab.code;
                return (
                  <button
                    aria-controls={`lyrics-panel-${tab.code}`}
                    aria-selected={isSelected}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#f2c85b] text-[#07080a]"
                        : "text-[#aeb6c0] hover:bg-white/[0.05] hover:text-[#f5f3ee]"
                    }`}
                    id={`lyrics-tab-${tab.code}`}
                    key={tab.code}
                    onClick={() => setActiveTab(tab.code)}
                    role="tab"
                    type="button"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : null}

          {annotations.length ? (
            <button
              className="inline-flex items-center gap-2.5 rounded-lg border border-[rgba(242,200,91,0.34)] bg-[rgba(242,200,91,0.08)] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2c85b] transition hover:border-[#f2c85b] hover:bg-[rgba(242,200,91,0.14)]"
              onClick={() => open(ordered[0], "badge_cta")}
              type="button"
            >
              <BookOpen aria-hidden="true" size={14} />
              <span>
                {annotations.length} Breaking Barz Moment{annotations.length === 1 ? "" : "s"}
              </span>
            </button>
          ) : null}
        </div>
      </div>

      <section
        aria-labelledby="release-lyrics-heading"
        className={
          hasRail
            ? "grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(310px,0.9fr)] lg:items-start lg:gap-12"
            : "max-w-4xl"
        }
      >
        <div className="min-w-0 space-y-8">
          <div className="public-panel px-5 py-7 sm:px-8 sm:py-9">
            {/* Canonical original lyrics stay mounted and power Breaking Barz */}
            {hasOriginal ? (
              <div
                aria-hidden={activeTab !== "original"}
                aria-labelledby={availableTabs.length > 1 ? "lyrics-tab-original" : undefined}
                className={activeTab === "original" ? "block" : "hidden"}
                id="lyrics-panel-original"
                role={availableTabs.length > 1 ? "tabpanel" : undefined}
              >
                <article
                  aria-label={`${releaseTitle} lyrics`}
                  className="min-w-0 pl-1 text-left sm:pl-6"
                >
                  <div className="min-w-0 max-w-full">
                    {document.tokens.map((token) => {
                      if (token.type === "heading") {
                        return (
                          <h3
                            className="mb-4 mt-9 flex max-w-full items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b] first:mt-0"
                            key={token.key}
                          >
                            <span className="shrink-0 whitespace-pre-wrap break-words">
                              {token.text}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-px min-w-8 flex-1 bg-[linear-gradient(90deg,rgba(242,200,91,0.36),transparent)]"
                            />
                          </h3>
                        );
                      }
                      if (token.type === "spacer") {
                        return <div aria-hidden="true" className="h-4" key={token.key} />;
                      }
                      const annotation = annotationForLine(
                        token.sectionKey,
                        token.sectionOccurrence,
                        token.lineIndex
                      );
                      if (!annotation) {
                        return (
                          <div
                            className="max-w-full whitespace-pre-wrap break-words text-[15px] leading-[1.85] text-[#d4dae3] sm:text-[16px]"
                            key={token.key}
                          >
                            {token.text}
                          </div>
                        );
                      }
                      const isStart = token.lineIndex === annotation.start_line_index;
                      const isEnd = token.lineIndex === annotation.end_line_index;
                      const isSelected = selected?.id === annotation.id;
                      return (
                        <Fragment key={token.key}>
                          <div
                            className={`group relative -mx-2 cursor-pointer border-l-2 px-3 pr-12 text-[15px] leading-[1.85] transition sm:pr-3 sm:text-[16px] ${
                              isStart ? "rounded-t-md pt-1.5" : ""
                            } ${isEnd ? "rounded-b-md pb-1.5" : ""} ${
                              isSelected
                                ? "border-[#f2c85b] bg-[rgba(242,200,91,0.16)] text-[#f5f3ee]"
                                : "border-[rgba(242,200,91,0.5)] bg-[rgba(242,200,91,0.06)] text-[#e8ecf2] hover:bg-[rgba(242,200,91,0.12)]"
                            }`}
                            data-breaking-barz-range
                            onClick={(event) => handleTextClick(event, annotation)}
                            onMouseEnter={() => startSummary(annotation)}
                            onMouseLeave={stopSummary}
                          >
                            {isStart ? (
                              <button
                                aria-label={`Open Breaking Barz explanation for: ${annotation.lyric_excerpt}`}
                                className="absolute right-1 top-1 flex min-h-9 min-w-9 items-center justify-center rounded-md border border-[rgba(242,200,91,0.45)] bg-[#14171f] text-[#f2c85b] transition hover:border-[#f2c85b] hover:bg-[rgba(242,200,91,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2c85b] sm:-left-10 sm:right-auto"
                                onBlur={stopSummary}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  open(annotation, "marker");
                                }}
                                onFocus={() => startSummary(annotation)}
                                ref={(node) => {
                                  if (node) markerRefs.current.set(annotation.id, node);
                                  else markerRefs.current.delete(annotation.id);
                                }}
                                type="button"
                              >
                                <BookOpen size={15} />
                              </button>
                            ) : null}
                            <span className="whitespace-pre-wrap break-words">{token.text}</span>
                            {isStart && summaryId === annotation.id && !selected ? (
                              <div
                                className="absolute right-0 top-full z-20 mt-2 w-[min(340px,calc(100vw-3rem))] rounded-xl border border-[rgba(242,200,91,0.35)] bg-[#14171f] p-4 shadow-2xl sm:left-2 sm:right-auto"
                                role="status"
                              >
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f2c85b]">
                                  {annotationTypeLabel(annotation.type)}
                                </p>
                                <p className="mt-2 text-sm leading-6 text-[#d4dae3]">
                                  {annotation.summary}
                                </p>
                                <p className="mt-2 text-xs font-semibold text-[#f2c85b]">
                                  Click to read the full breakdown
                                </p>
                              </div>
                            ) : null}
                          </div>
                        </Fragment>
                      );
                    })}
                  </div>
                </article>
              </div>
            ) : null}

            {/* Optional language translation panels stay mounted in the DOM for SEO crawlability */}
            {translationEntries.map((entry) => {
              const isSelected = activeTab === entry.code;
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
                  {hasOriginal ? (
                    <p className="mb-5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#9aa2ae]">
                      Showing <strong className="text-[#f5f3ee]">{entry.label}</strong> translation/version. Switch to{" "}
                      <button
                        className="font-semibold text-[#f2c85b] underline-offset-4 hover:underline"
                        onClick={() => setActiveTab("original")}
                        type="button"
                      >
                        Original
                      </button>{" "}
                      for canonical track lyrics{annotations.length ? " and interactive Breaking Barz" : ""}.
                    </p>
                  ) : null}
                  <div className="whitespace-pre-wrap text-[15px] leading-[1.85] text-[#d4dae3] sm:text-[16px]">
                    {entry.text}
                  </div>
                </div>
              );
            })}
          </div>

          {trimmedLore ? (
            <section
              aria-labelledby="lore-breakdown-heading"
              className="public-panel px-5 py-7 sm:px-8 sm:py-8"
            >
              <p className="public-eyebrow">Lore &amp; Bars Breakdown</p>
              <h2
                className="public-heading mt-2 text-2xl font-semibold"
                id="lore-breakdown-heading"
              >
                Wordplay, Punchlines &amp; Anime References
              </h2>
              <div className="mt-5 whitespace-pre-wrap text-[15px] leading-7 text-[#c5cbd4]">
                {trimmedLore}
              </div>
            </section>
          ) : null}

          {annotations.length ? (
            <details className="rounded-xl border border-[rgba(242,200,91,0.2)] bg-[rgba(242,200,91,0.04)] px-5 py-4">
              <summary className="cursor-pointer font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f2c85b]">
                All {annotations.length} Annotated Moments in This Track
              </summary>
              <div className="mt-5 space-y-5">
                {ordered.map((annotation) => (
                  <article
                    className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                    key={annotation.id}
                  >
                    <button
                      className="text-left text-sm font-semibold text-[#f5f3ee] hover:text-[#f2c85b]"
                      onClick={() => open(annotation, "index_list")}
                      type="button"
                    >
                      {annotation.title}
                    </button>
                    <blockquote className="mt-2 border-l border-[#f2c85b]/50 pl-3 text-sm italic leading-6 text-[#d4dae3]">
                      {annotation.lyric_excerpt}
                    </blockquote>
                    <p className="mt-2 text-sm leading-6 text-[#9aa2ae]">
                      {annotation.summary}
                    </p>
                  </article>
                ))}
              </div>
            </details>
          ) : null}
        </div>

        {hasRail ? (
          <aside
            aria-label={`${releaseTitle} media, annotations, and related releases`}
            className="space-y-8 lg:sticky lg:top-24"
          >
            <div className="hidden lg:block">
              {selected ? (
                <AnnotationPanel
                  annotation={selected}
                  headingRef={headingRef}
                  index={selectedIndex}
                  onClose={close}
                  onNavigate={navigate}
                  releaseId={releaseId}
                  total={ordered.length}
                />
              ) : null}
            </div>
            {rail}
          </aside>
        ) : null}
      </section>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/75 backdrop-blur-sm lg:hidden"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) close();
          }}
        >
          <div
            aria-modal="true"
            className="max-h-[88vh] w-full overflow-y-auto rounded-t-2xl border border-white/10 bg-[#0e1015] p-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
            role="dialog"
          >
            <AnnotationPanel
              annotation={selected}
              headingRef={headingRef}
              index={selectedIndex}
              onClose={close}
              onNavigate={navigate}
              releaseId={releaseId}
              total={ordered.length}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
