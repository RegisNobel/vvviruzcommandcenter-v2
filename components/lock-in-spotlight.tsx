"use client";

import Image from "next/image";
import {ArrowRight} from "lucide-react";

import {HomepageTrackedLink} from "@/components/homepage-tracked-link";

export type LockInSpotlightRelease = {
  coverArtAltText: string;
  coverArtPath: string;
  id: string;
  slug: string;
  title: string;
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
    "group/action inline-flex min-h-12 items-center justify-center gap-3 border border-[rgba(242,200,91,0.75)] bg-[#f2c85b] px-6 py-3 text-sm font-black uppercase tracking-[0.15em] text-[#07080a] shadow-[0_0_28px_rgba(242,200,91,0.2)] transition duration-300 hover:border-[#ffe58d] hover:bg-[#ffd970] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c85b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080a]";

  return (
    <section className="relative isolate overflow-clip border-y border-[rgba(242,200,91,0.28)] bg-[#07080a]">
      {release?.coverArtPath ? (
        <Image
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden scale-110 object-cover opacity-25 blur-3xl sm:block"
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          src={release.coverArtPath}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,8,10,0.98)_0%,rgba(7,8,10,0.92)_48%,rgba(7,8,10,0.52)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_50%,rgba(242,200,91,0.18),transparent_36%)]" />

      <div className="relative grid min-h-[480px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] lg:px-12 lg:py-16">
        <div className="relative z-10 max-w-3xl">
          <p className="public-eyebrow">{eyebrow}</p>
          <Heading className="public-heading mt-5 max-w-[12ch] text-[clamp(2.75rem,7vw,6.5rem)] font-black uppercase leading-[0.87] tracking-[-0.055em] text-[#fff8ec]">
            {headline}
          </Heading>
          <p className="mt-7 max-w-xl text-sm font-bold uppercase tracking-[0.18em] text-[#d7dde5] sm:text-base">
            {statement}
          </p>
          <div className="mt-9">
            {preview ? (
              <span className={actionClassName}>
                {ctaLabel}
                <ArrowRight aria-hidden="true" size={17} />
              </span>
            ) : (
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
            )}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[430px] lg:justify-self-end">
          <div className="pointer-events-none absolute -inset-10 rounded-full bg-[rgba(246,201,69,0.11)] blur-3xl" />
          {release?.coverArtPath ? (
            <Image
              alt={release.coverArtAltText}
              className="relative object-cover shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
              fill
              sizes="(max-width: 1024px) 82vw, 430px"
              src={release.coverArtPath}
            />
          ) : (
            <div className="public-art-placeholder relative flex h-full items-end p-7 text-left">
              <span className="text-2xl font-black uppercase tracking-[-0.02em] text-[#fff8ec]">
                LOCK-IN PROTOCOL
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
