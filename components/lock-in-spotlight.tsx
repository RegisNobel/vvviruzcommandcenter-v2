"use client";

import Image from "next/image";
import {ArrowRight} from "lucide-react";

import {HomepageTrackedLink} from "@/components/homepage-tracked-link";
import {PublicPreviewButton} from "@/components/public-quick-preview";

export type LockInSpotlightRelease = {
  appleMusicUrl?: string;
  coverArtAltText: string;
  coverArtPath: string;
  featuredVideoUrl?: string;
  id: string;
  slug: string;
  spotifyUrl?: string;
  title: string;
  youtubeUrl?: string;
  youtubeVideoId?: string;
};

type LockInSpotlightProps = {
  asHero?: boolean;
  ctaLabel: string;
  eyebrow: string;
  headline: string;
  preview?: boolean;
  release: LockInSpotlightRelease | null;
  statement: string;
};

export function LockInSpotlight({
  asHero = false,
  ctaLabel,
  eyebrow,
  headline,
  preview = false,
  release,
  statement
}: LockInSpotlightProps) {
  const Heading = asHero ? "h1" : "h2";
  const destination = release ? `/music/${release.slug}` : "/music";
  const actionClassName =
    "group/action inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[rgba(242,200,91,0.75)] bg-[#f2c85b] px-6 py-3 text-sm font-black uppercase tracking-[0.14em] text-[#07080a] shadow-[0_0_28px_rgba(242,200,91,0.18)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ffe58d] hover:bg-[#ffd970] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c85b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080a]";

  return (
    <section className="relative isolate overflow-clip rounded-2xl border border-[rgba(242,200,91,0.24)] bg-[#0b0e14]">
      {release?.coverArtPath ? (
        <Image
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden scale-110 object-cover opacity-20 blur-3xl sm:block"
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          src={release.coverArtPath}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(7,8,10,0.96)_0%,rgba(11,13,18,0.88)_52%,rgba(11,13,18,0.52)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_50%,rgba(242,200,91,0.14),transparent_40%)]" />

      <div className="relative grid min-h-[440px] items-center gap-10 px-6 py-10 sm:px-9 sm:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:px-12 lg:py-14">
        <div className="relative z-10 max-w-3xl">
          <p className="public-eyebrow">{eyebrow}</p>
          <Heading className="public-heading mt-4 max-w-[12ch] text-[clamp(2.5rem,6.5vw,5.6rem)] font-black uppercase leading-[0.9] tracking-[-0.05em] text-[#f5f3ee]">
            {headline}
          </Heading>
          <p className="mt-6 max-w-xl text-sm font-semibold uppercase tracking-[0.16em] text-[#c5cbd4] sm:text-base">
            {statement}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {preview ? (
              <span className={actionClassName}>
                {ctaLabel}
                <ArrowRight aria-hidden="true" size={17} />
              </span>
            ) : (
              <>
                <HomepageTrackedLink
                  className={actionClassName}
                  eventType="homepage_spotlight_click"
                  href={destination}
                  linkLabel={ctaLabel}
                  linkType="lock_in_spotlight"
                  releaseId={release?.id || null}
                >
                  {ctaLabel}
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform group-hover/action:translate-x-1"
                    size={17}
                  />
                </HomepageTrackedLink>
                {release ? (
                  <PublicPreviewButton
                    className="public-action-secondary min-h-12 px-5"
                    track={{
                      appleMusicUrl: release.appleMusicUrl,
                      coverArtPath: release.coverArtPath,
                      featuredVideoUrl: release.featuredVideoUrl,
                      slug: release.slug,
                      spotifyUrl: release.spotifyUrl,
                      subtitle: "Featured Spotlight Track",
                      title: release.title,
                      youtubeUrl: release.youtubeUrl,
                      youtubeVideoId: release.youtubeVideoId
                    }}
                  />
                ) : null}
              </>
            )}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[400px] lg:justify-self-end">
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-[rgba(242,200,91,0.1)] blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
            {release?.coverArtPath ? (
              <Image
                alt={release.coverArtAltText}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 82vw, 400px"
                src={release.coverArtPath}
              />
            ) : (
              <div className="public-art-placeholder flex h-full items-end p-7 text-left">
                <span className="text-2xl font-black uppercase tracking-[-0.02em] text-[#f5f3ee]">
                  LOCK-IN PROTOCOL
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
