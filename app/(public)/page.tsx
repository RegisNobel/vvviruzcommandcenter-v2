export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import type {Metadata} from "next";

import {HomepageTrackedLink} from "@/components/homepage-tracked-link";
import {LockInSpotlight} from "@/components/lock-in-spotlight";
import {PublicReleaseCard} from "@/components/public-release-card";
import {getPublicProjectPath} from "@/lib/public-projects";
import {getPublicReleaseDiscoveryMetadata} from "@/lib/public-utils";
import {readPublicExclusiveOffer} from "@/lib/repositories/exclusive-offer";
import {listPublicBreakingBarz} from "@/lib/repositories/breaking-barz";
import {
  getHomepageProjects,
  getLockInSpotlightRelease,
  getRandomPublishedReleases,
  getSiteSettings
} from "@/lib/repositories/public-site";

const VIBE_LANES = [
  {label: "Anime Rap Hub", href: "/anime-rap", tag: "ANIME"},
  {label: "Workout / Beast Mode", href: "/music/beast-mode", tag: "GYM"},
  {label: "Multiversus Battles", href: "/projects/multiversus", tag: "VERSUS"},
  {label: "Bilingual / Switch", href: "/projects/switch", tag: "EN/FR/ES"},
  {label: "Breaking Barz", href: "/breaking-barz", tag: "BARS"}
] as const;

const HOME_SEO_TITLE = "vvviruz | Anime Rap, Nerdcore & Trilingual Hip-Hop";
const HOME_SEO_DESCRIPTION =
  "Official home of vvviruz: anime rap, nerdcore, and trilingual hip-hop across English, French, and Spanish with sharp punchlines and character-driven storytelling.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {absolute: HOME_SEO_TITLE},
    description: HOME_SEO_DESCRIPTION,
    alternates: {canonical: "/"},
    openGraph: {
      type: "website",
      title: HOME_SEO_TITLE,
      description: HOME_SEO_DESCRIPTION,
      url: "/"
    },
    twitter: {
      card: "summary",
      title: HOME_SEO_TITLE,
      description: HOME_SEO_DESCRIPTION
    }
  };
}

export default async function PublicHomePage() {
  const siteSettings = await getSiteSettings();
  const [projects, spotlightRelease, randomReleasePool, exclusiveOfferState, breakingBarzFeed] =
    await Promise.all([
      getHomepageProjects(),
      getLockInSpotlightRelease(siteSettings.site_content.home.lock_in_spotlight_release_id),
      getRandomPublishedReleases(4),
      readPublicExclusiveOffer(),
      listPublicBreakingBarz({page: 1}).catch(() => null)
    ]);
  const featuredBars = breakingBarzFeed?.entries.slice(0, 3) ?? [];
  const content = siteSettings.site_content.home;
  const projectContent = siteSettings.site_content.projects;
  const randomReleases = randomReleasePool
    .filter((release) => release.id !== spotlightRelease?.id)
    .slice(0, 3);
  const platformLabels = {
    spotify: siteSettings.site_content.platforms.spotify_label,
    apple_music: siteSettings.site_content.platforms.apple_music_label,
    youtube: siteSettings.site_content.platforms.youtube_label
  };
  return (
    <main className="public-page-wrap">
      <div className="space-y-16 sm:space-y-20">
        <LockInSpotlight
          asHero
          ctaLabel={content.lock_in_spotlight_cta_label || "GO BEAST MODE"}
          eyebrow={content.lock_in_spotlight_eyebrow || "5:00 AM PROTOCOL"}
          headline={content.lock_in_spotlight_headline || "SURPASS YOUR LIMITS"}
          release={
            spotlightRelease
              ? {
                  coverArtAltText:
                    getPublicReleaseDiscoveryMetadata(spotlightRelease).coverArtAltText,
                  coverArtPath: spotlightRelease.cover_art_path,
                  id: spotlightRelease.id,
                  slug: spotlightRelease.slug,
                  title: spotlightRelease.title
                }
              : null
          }
          statement={content.lock_in_spotlight_statement || "IGNORE THE NOISE. LOCK IN."}
        />

        {/* Quick Vibe Discovery Rail + Anime Rap Positioning Intro */}
        <section aria-label="Quick vibe discovery" className="space-y-4 border-y border-white/10 bg-[#0d0f13]/85 px-4 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-3xl text-sm leading-6 text-[#d4dae3]">
              <strong className="font-semibold text-[#f5f3ee]">vvviruz</strong> makes lyrical{" "}
              <Link className="font-semibold text-[#f2c85b] underline-offset-4 hover:underline" href="/anime-rap">
                anime rap
              </Link>{" "}
              and trilingual hip-hop in English, French, and Spanish, built around character-driven storytelling, gym-ready energy, and bars worth decoding.
            </p>
            <Link
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f2c85b] hover:text-[#ffd970]"
              href="/anime-rap"
            >
              Browse Anime Rap Catalog <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
            <span className="mr-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b]">
              Pick Your Lane
            </span>
            {VIBE_LANES.map((lane) => (
              <Link
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12151c] px-3 py-1.5 text-xs font-semibold text-[#f5f3ee] transition hover:border-[#f2c85b] hover:bg-[rgba(242,200,91,0.12)] hover:text-[#f2c85b]"
                href={lane.href}
                key={lane.href}
              >
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#f2c85b]/80 group-hover:text-[#f2c85b]">
                  {lane.tag}
                </span>
                <span>{lane.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {projects.length > 0 ? (
          <section className="space-y-5">
            <div className="max-w-2xl">
              <p className="public-eyebrow">{projectContent.homepage_eyebrow}</p>
              <h2 className="public-heading mt-3 text-3xl font-semibold sm:text-4xl">
                {projectContent.homepage_heading}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#aeb6c0]">
                {projectContent.homepage_description}
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {projects.map((project) => {
                const release = project.representativeRelease;
                const href = getPublicProjectPath(project.slug);

                return (
                  <HomepageTrackedLink
                    className="public-quiet-card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[rgba(246,201,69,0.34)]"
                    eventType="project_card_click"
                    href={href}
                    key={project.id}
                    linkLabel={project.slug}
                    linkType="release_project"
                    releaseId={release.id}
                  >
                    <span className="public-art-frame relative block aspect-[4/3] overflow-hidden rounded-none border-0 border-b border-white/10">
                      {release.cover_art_path ? (
                        <Image
                          alt={getPublicReleaseDiscoveryMetadata(release).coverArtAltText}
                          className="object-cover transition duration-500 group-hover:scale-[1.035]"
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          src={release.cover_art_path}
                        />
                      ) : (
                        <span className="public-art-placeholder px-5 text-center text-sm uppercase tracking-[0.2em]">
                          {project.name}
                        </span>
                      )}
                    </span>
                    <span className="flex flex-1 flex-col px-5 py-5">
                      <span className="public-eyebrow">{project.releaseCount} releases</span>
                      <strong className="mt-3 text-xl tracking-[-0.03em] text-[#fff8ec]">
                        {project.name}
                      </strong>
                      <span className="mt-3 line-clamp-4 text-sm leading-6 text-[#aeb6c0]">
                        {project.description}
                      </span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#e3c16e]">
                        {projectContent.homepage_card_cta_label} <ArrowUpRight size={15} />
                      </span>
                    </span>
                  </HomepageTrackedLink>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="public-eyebrow">{content.recent_releases_eyebrow}</p>
              <h2 className="public-heading mt-3 text-3xl font-semibold sm:text-4xl">
                {content.recent_releases_heading}
              </h2>
              <p className="mt-2 text-sm text-[#aeb6c0]">
                {content.recent_releases_description}
              </p>
            </div>
            <Link className="text-sm font-semibold text-[#e3c16e] hover:text-[#fff2c8]" href="/music">
              {content.recent_releases_view_all_label}
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {randomReleases.map((release) => (
              <PublicReleaseCard
                fallbackText={siteSettings.artist_name}
                key={release.id}
                platformLabels={platformLabels}
                release={release}
              />
            ))}
          </div>
        </section>

        {featuredBars.length > 0 ? (
          <section className="space-y-5" aria-labelledby="featured-bars-heading">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="public-eyebrow">Breaking Barz</p>
                <h2 className="public-heading mt-3 text-3xl font-semibold sm:text-4xl" id="featured-bars-heading">
                  Clever anime bars, broken down
                </h2>
                <p className="mt-2 text-sm text-[#9aa2ae]">
                  Double meanings, anime lore references, and punchlines built to reward a closer listen.
                </p>
              </div>
              <Link className="text-sm font-semibold text-[#f2c85b] hover:text-[#ffd970]" href="/breaking-barz">
                Explore Breaking Barz
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {featuredBars.map((entry) => (
                <Link
                  className="public-quiet-card group flex flex-col justify-between p-5 transition hover:-translate-y-1 hover:border-[rgba(242,200,91,0.45)]"
                  href={`/breaking-barz/${entry.slug}`}
                  key={entry.id}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f2c85b]">
                        {entry.songTitle}
                      </span>
                      {entry.categories[0] ? (
                        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#b2b8c2]">
                          {entry.categories[0].name}
                        </span>
                      ) : null}
                    </div>
                    <blockquote className="mt-4 border-l-2 border-[#f2c85b] pl-3.5 text-base font-semibold leading-snug text-[#f5f3ee]">
                      &ldquo;{entry.version.lyricExcerpt}&rdquo;
                    </blockquote>
                    <p className="mt-3 line-clamp-3 text-xs leading-6 text-[#9aa2ae]">
                      {entry.version.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f2c85b] group-hover:text-[#ffd970]">
                    Read breakdown <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {exclusiveOfferState.offer.exclusive_track_enabled ? (
          <section className="public-panel relative overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,201,69,0.14),transparent_48%)]" />
            <div className="relative mx-auto max-w-3xl">
              <p className="public-eyebrow">{content.exclusive_cta_eyebrow}</p>
              <h2 className="public-heading mt-4 text-3xl font-semibold sm:text-5xl">
                {content.exclusive_cta_heading}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#b8c0ca]">
                {content.exclusive_cta_description}
              </p>
              <HomepageTrackedLink
                className="public-action-primary mt-8"
                eventType="homepage_exclusives_click"
                href="/exclusives"
                linkLabel={content.exclusive_cta_label}
                linkType="insider_access"
              >
                {content.exclusive_cta_label}
                <ArrowUpRight size={15} />
              </HomepageTrackedLink>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
