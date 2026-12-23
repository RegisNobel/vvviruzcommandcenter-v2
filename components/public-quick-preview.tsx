"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import Link from "next/link";
import {ArrowUpRight, ExternalLink, Play, Volume2, X} from "lucide-react";

import {extractYouTubeVideoId} from "@/lib/release-seo";

export type PreviewTrack = {
  title: string;
  slug: string;
  subtitle?: string;
  coverArtPath?: string;
  youtubeUrl?: string;
  youtubeVideoId?: string;
  featuredVideoUrl?: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
};

type PreviewContextValue = {
  activeTrack: PreviewTrack | null;
  openPreview: (track: PreviewTrack) => void;
  closePreview: () => void;
};

const PublicPreviewContext = createContext<PreviewContextValue | null>(null);

function getSpotifyEmbedUrl(url: string | undefined) {
  if (!url) return null;
  const match = url.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/i
  );
  if (!match) return null;
  return `https://open.spotify.com/embed/${match[1].toLowerCase()}/${match[2]}?utm_source=generator&theme=0`;
}

export function canPreviewTrack(track: {
  youtubeUrl?: string;
  youtubeVideoId?: string;
  featuredVideoUrl?: string;
  spotifyUrl?: string;
}) {
  const ytId = extractYouTubeVideoId(
    track.youtubeVideoId || track.featuredVideoUrl || track.youtubeUrl || ""
  );
  if (ytId) return true;
  return Boolean(getSpotifyEmbedUrl(track.spotifyUrl));
}

export function usePublicPreview() {
  return useContext(PublicPreviewContext);
}

export function PublicPreviewButton({
  className = "",
  compact = false,
  track
}: {
  className?: string;
  compact?: boolean;
  track: PreviewTrack;
}) {
  const preview = usePublicPreview();
  if (!preview || !canPreviewTrack(track)) {
    return null;
  }

  return (
    <button
      aria-label={`Preview ${track.title}`}
      className={
        className ||
        (compact
          ? "inline-flex items-center gap-1.5 rounded-full border border-[rgba(242,200,91,0.55)] bg-[#07080a]/85 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f2c85b] backdrop-blur-md transition hover:scale-[1.03] hover:bg-[#f2c85b] hover:text-[#07080a]"
          : "public-action-secondary")
      }
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        preview.openPreview(track);
      }}
      type="button"
    >
      <Play aria-hidden="true" fill="currentColor" size={compact ? 12 : 15} />
      <span>Preview</span>
    </button>
  );
}

export function PublicPreviewProvider({children}: {children: ReactNode}) {
  const [activeTrack, setActiveTrack] = useState<PreviewTrack | null>(null);
  const [mode, setMode] = useState<"youtube" | "spotify">("youtube");

  const openPreview = useCallback((track: PreviewTrack) => {
    const ytId = extractYouTubeVideoId(
      track.youtubeVideoId || track.featuredVideoUrl || track.youtubeUrl || ""
    );
    setMode(ytId ? "youtube" : "spotify");
    setActiveTrack(track);
  }, []);

  const closePreview = useCallback(() => {
    setActiveTrack(null);
  }, []);

  useEffect(() => {
    if (!activeTrack) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveTrack(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTrack]);

  const contextValue = useMemo(
    () => ({activeTrack, openPreview, closePreview}),
    [activeTrack, openPreview, closePreview]
  );

  const ytId = activeTrack
    ? extractYouTubeVideoId(
        activeTrack.youtubeVideoId ||
          activeTrack.featuredVideoUrl ||
          activeTrack.youtubeUrl ||
          ""
      )
    : null;
  const spotifyEmbed = activeTrack ? getSpotifyEmbedUrl(activeTrack.spotifyUrl) : null;
  const activeMode = mode === "youtube" && ytId ? "youtube" : spotifyEmbed ? "spotify" : "youtube";

  return (
    <PublicPreviewContext.Provider value={contextValue}>
      {children}

      {activeTrack ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) closePreview();
          }}
        >
          <div
            aria-label={`Previewing ${activeTrack.title}`}
            aria-modal="true"
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[rgba(242,200,91,0.3)] bg-[#101319] shadow-[0_28px_80px_rgba(0,0,0,0.7)]"
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2c85b]">
                  <Volume2 size={13} />
                  Quick Preview
                </p>
                <h2 className="mt-1 truncate text-xl font-bold text-[#f5f3ee]">
                  {activeTrack.title}
                </h2>
                {activeTrack.subtitle ? (
                  <p className="mt-0.5 truncate text-xs text-[#8b94a3]">
                    {activeTrack.subtitle}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {ytId && spotifyEmbed ? (
                  <div className="inline-flex rounded-lg border border-white/10 bg-[#0b0d12] p-0.5 font-mono text-[11px]">
                    <button
                      className={`rounded-md px-2.5 py-1 font-semibold transition ${
                        activeMode === "youtube"
                          ? "bg-[#f2c85b] text-[#07080a]"
                          : "text-[#8b94a3] hover:text-[#f5f3ee]"
                      }`}
                      onClick={() => setMode("youtube")}
                      type="button"
                    >
                      Video
                    </button>
                    <button
                      className={`rounded-md px-2.5 py-1 font-semibold transition ${
                        activeMode === "spotify"
                          ? "bg-[#f2c85b] text-[#07080a]"
                          : "text-[#8b94a3] hover:text-[#f5f3ee]"
                      }`}
                      onClick={() => setMode("spotify")}
                      type="button"
                    >
                      Spotify
                    </button>
                  </div>
                ) : null}
                <button
                  aria-label="Close preview"
                  className="rounded-lg border border-white/10 p-2 text-[#9aa2ae] transition hover:border-white/25 hover:text-white"
                  onClick={closePreview}
                  type="button"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="bg-[#07080a] p-4 sm:p-5">
              {activeMode === "youtube" && ytId ? (
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <iframe
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="aspect-video w-full"
                    src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                    title={`${activeTrack.title} video preview`}
                  />
                </div>
              ) : spotifyEmbed ? (
                <iframe
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  className="h-[152px] w-full rounded-xl"
                  loading="lazy"
                  src={spotifyEmbed}
                  title={`${activeTrack.title} Spotify preview`}
                />
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b0d12] px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {activeTrack.spotifyUrl ? (
                  <a
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#f5f3ee] transition hover:border-[#f2c85b]/50 hover:text-[#f2c85b]"
                    href={activeTrack.spotifyUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Spotify <ExternalLink size={12} />
                  </a>
                ) : null}
                {activeTrack.appleMusicUrl ? (
                  <a
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#f5f3ee] transition hover:border-[#f2c85b]/50 hover:text-[#f2c85b]"
                    href={activeTrack.appleMusicUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Apple Music <ExternalLink size={12} />
                  </a>
                ) : null}
                {activeTrack.youtubeUrl ? (
                  <a
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#f5f3ee] transition hover:border-[#f2c85b]/50 hover:text-[#f2c85b]"
                    href={activeTrack.youtubeUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    YouTube <ExternalLink size={12} />
                  </a>
                ) : null}
              </div>

              <Link
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f2c85b] hover:text-[#ffd970]"
                href={`/music/${encodeURIComponent(activeTrack.slug)}`}
                onClick={closePreview}
              >
                Lyrics &amp; Breaking Barz <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </PublicPreviewContext.Provider>
  );
}
