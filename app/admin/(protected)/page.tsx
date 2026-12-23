export const dynamic = "force-dynamic";

import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Disc3,
  ExternalLink,
  Mail,
  Plus,
  Sparkles,
  Upload
} from "lucide-react";

import {prisma} from "@/lib/db/prisma";

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}

function formatDate(date: Date | null) {
  if (!date) return "Not set";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

export default async function AdminOverviewCockpitPage() {
  const [
    totalReleases,
    publishedReleases,
    animeRapCount,
    activeSubscribers,
    unmatchedMappings,
    pendingBarz,
    openCommissions,
    latestBatch,
    latestSpotifyImport,
    recentReleases
  ] = await Promise.all([
    prisma.release.count({where: {catalogScope: "VVVIRUZ"}}),
    prisma.release.count({where: {catalogScope: "VVVIRUZ", isPublished: true}}),
    prisma.release.count({where: {catalogScope: "VVVIRUZ", isAnimeRap: true, isPublished: true}}),
    prisma.subscriber.count({where: {status: "subscribed"}}).catch(() => 0),
    prisma.analyticsImportRow.count({
      where: {mappingStatus: {in: ["UNMATCHED", "UNREVIEWED", "SUGGESTED", "CONFLICT"]}}
    }).catch(() => 0),
    prisma.breakingBarzSubmission.count({where: {status: "pending"}}).catch(() => 0),
    prisma.commissionRequest.count({where: {status: {in: ["new", "in_review"]}}}).catch(() => 0),
    prisma.adImportBatch
      .findFirst({
        orderBy: {createdAt: "desc"},
        select: {
          id: true,
          name: true,
          reportingStart: true,
          reportingEnd: true,
          reports: {select: {spend: true}}
        }
      })
      .catch(() => null),
    prisma.analyticsImport
      .findFirst({
        where: {status: "IMPORTED"},
        orderBy: {uploadedAt: "desc"},
        select: {id: true, importType: true, uploadedAt: true}
      })
      .catch(() => null),
    prisma.release.findMany({
      where: {catalogScope: "VVVIRUZ"},
      orderBy: [{updatedOn: "desc"}],
      take: 6,
      select: {
        id: true,
        slug: true,
        title: true,
        type: true,
        isPublished: true,
        isAnimeRap: true,
        animeFranchise: true,
        updatedOn: true
      }
    })
  ]);

  const latestBatchSpend = latestBatch
    ? latestBatch.reports.reduce((sum, row) => sum + (row.spend ?? 0), 0)
    : 0;

  const attentionItems = [
    unmatchedMappings > 0
      ? {
          href: "/admin/retention-lab/mappings",
          title: `${unmatchedMappings} Spotify song row${unmatchedMappings === 1 ? "" : "s"} in Mapping Queue`,
          detail: "Confirm catalog matches so those streams and saves count in Retention Lab.",
          cta: "Open Mapping Queue"
        }
      : null,
    pendingBarz > 0
      ? {
          href: "/admin/breaking-barz",
          title: `${pendingBarz} fan Breaking Barz suggestion${pendingBarz === 1 ? "" : "s"} waiting`,
          detail: "Approve and publish or reject community lyric breakdowns.",
          cta: "Review Suggestions"
        }
      : null,
    openCommissions > 0
      ? {
          href: "/admin/commissions",
          title: `${openCommissions} open commission inquiry${openCommissions === 1 ? "" : "s"}`,
          detail: "Review incoming feature or custom track requests.",
          cta: "Open Commissions"
        }
      : null
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Calm Command Header */}
      <section className="command-surface px-6 py-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="field-label text-brand-primary">Artist Ops Cockpit</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Command Center
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary">
              One place to manage drops, read Spotify retention vs. Meta spend, and keep vvviruz.com sharp.
              Press <kbd className="rounded border border-edge bg-input px-1.5 py-0.5 font-mono text-[11px] text-brand-primary">Ctrl K</kbd> anytime to jump straight to any release or tool.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link className="action-button-primary" href="/admin/releases/new">
              <Plus size={16} />
              New Release
            </Link>
            <Link className="action-button-secondary" href="/admin/retention-lab">
              <BarChart3 size={15} />
              Retention Lab
            </Link>
          </div>
        </div>
      </section>

      {/* Top 4 Decisive Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          className="command-surface group block p-5 transition hover:border-[rgba(242,200,91,0.4)]"
          href="/admin/releases"
        >
          <div className="flex items-center justify-between">
            <p className="field-label">Catalog</p>
            <Disc3 className="text-brand-primary opacity-80" size={16} />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-ink">
            {publishedReleases}
            <span className="ml-1.5 text-sm font-normal text-muted">/ {totalReleases}</span>
          </p>
          <p className="mt-2 text-xs text-muted">
            Published tracks · {animeRapCount} on Anime Rap hub
          </p>
        </Link>

        <Link
          className="command-surface group block p-5 transition hover:border-[rgba(242,200,91,0.4)]"
          href="/admin/ad-lab"
        >
          <div className="flex items-center justify-between">
            <p className="field-label">Latest Meta Batch</p>
            <BarChart3 className="text-brand-primary opacity-80" size={16} />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-ink">
            {latestBatch ? formatMoney(latestBatchSpend) : "None"}
          </p>
          <p className="mt-2 truncate text-xs text-muted">
            {latestBatch
              ? `${latestBatch.name || "Meta Import"} · ${formatDate(latestBatch.reportingEnd)}`
              : "Import Meta CSVs in Ad Lab"}
          </p>
        </Link>

        <Link
          className="command-surface group block p-5 transition hover:border-[rgba(242,200,91,0.4)]"
          href="/admin/audience"
        >
          <div className="flex items-center justify-between">
            <p className="field-label">Active Subscribers</p>
            <Mail className="text-brand-primary opacity-80" size={16} />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-ink">
            {activeSubscribers}
          </p>
          <p className="mt-2 text-xs text-muted">
            Insider Access &amp; Vault notifications
          </p>
        </Link>

        <Link
          className="command-surface group block p-5 transition hover:border-[rgba(242,200,91,0.4)]"
          href="/admin/retention-lab/imports"
        >
          <div className="flex items-center justify-between">
            <p className="field-label">Spotify Sync</p>
            <Upload className="text-brand-primary opacity-80" size={16} />
          </div>
          <p className="mt-3 text-xl font-bold text-ink">
            {latestSpotifyImport ? formatDate(latestSpotifyImport.uploadedAt) : "No imports"}
          </p>
          <p className="mt-2 text-xs text-muted">
            {latestSpotifyImport
              ? `Last: ${latestSpotifyImport.importType.replaceAll("_", " ").toLowerCase()}`
              : "Upload Spotify CSVs to track retention"}
          </p>
        </Link>
      </section>

      {/* Needs Attention */}
      {attentionItems.length > 0 ? (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-brand-primary" size={16} />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Needs Your Attention
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {attentionItems.map((item) => (
              <Link
                className="command-surface flex flex-col justify-between gap-4 border-[rgba(242,200,91,0.28)] p-5 transition hover:border-brand-primary"
                href={item.href}
                key={item.href}
              >
                <div>
                  <p className="text-base font-semibold text-ink">{item.title}</p>
                  <p className="mt-1.5 text-xs leading-5 text-secondary">{item.detail}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary">
                  {item.cta} <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Main Split: Recent Releases + Quick Actions */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]">
        <section className="command-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-edge px-5 py-4">
            <div>
              <p className="field-label">Catalog</p>
              <h2 className="mt-1 text-lg font-bold text-ink">Recently Updated Releases</h2>
            </div>
            <Link
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              href="/admin/releases"
            >
              All Releases <ArrowRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-edge">
            {recentReleases.map((release) => (
              <Link
                className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-surface-hover"
                href={`/admin/releases/${release.id}`}
                key={release.id}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold text-ink">{release.title}</p>
                    <span className={release.isPublished ? "status-badge-ready !py-0.5 text-[10px]" : "status-badge-neutral !py-0.5 text-[10px]"}>
                      {release.isPublished ? "Live" : "Draft"}
                    </span>
                    {release.isAnimeRap ? (
                      <span className="status-badge-current !py-0.5 text-[10px]">
                        {release.animeFranchise || "Anime Rap"}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    /music/{release.slug} · Updated {formatDate(release.updatedOn)}
                  </p>
                </div>
                <ArrowRight className="shrink-0 text-muted" size={15} />
              </Link>
            ))}
          </div>
        </section>

        <section className="command-surface p-5">
          <p className="field-label">Quick Workflows</p>
          <h2 className="mt-1 text-lg font-bold text-ink">Jump Right In</h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
            {[
              {href: "/admin/retention-lab/imports", label: "Upload Spotify CSVs", sub: "Artist timeline, songs, playlists", icon: Upload},
              {href: "/admin/ad-lab/import", label: "Upload Meta Ads CSVs", sub: "Daily performance & video exports", icon: Upload},
              {href: "/admin/anime-rap", label: "Anime Rap Hub Manager", sub: "Franchise tags & hub ordering", icon: Sparkles},
              {href: "/admin/breaking-barz", label: "Breaking Barz", sub: "Publish punchlines & review fan picks", icon: BookOpen},
              {href: "/admin/fan-content", label: "Vault & Latest Intel", sub: "Site-exclusive $9.99+ drops & ticker", icon: Sparkles},
              {href: "/", label: "Inspect Live Site", sub: "Open vvviruz.com in new tab", icon: ExternalLink, external: true}
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  className="flex items-center justify-between gap-3 rounded-xl border border-edge bg-input px-4 py-3 transition hover:border-[rgba(242,200,91,0.4)] hover:bg-surface-hover"
                  href={item.href}
                  key={item.href}
                  target={item.external ? "_blank" : undefined}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="shrink-0 text-brand-primary" size={16} />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{item.label}</span>
                      <span className="block text-xs text-muted">{item.sub}</span>
                    </span>
                  </span>
                  <ArrowRight className="shrink-0 text-muted" size={14} />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
