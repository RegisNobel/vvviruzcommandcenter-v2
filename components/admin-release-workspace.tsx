import Link from "next/link";
import {notFound} from "next/navigation";

import {ReleaseDetailEditor} from "@/components/release-detail-editor";
import {ReleaseCampaignTimelineSection} from "@/components/release-campaign-timeline-section";
import {ReleaseRetentionSection} from "@/components/release-retention-section";
import {ArtistReleasePlacementControl} from "@/components/artist-release-placement-control";
import {
  readAdPerformanceTimeline,
  readCreativePerformanceMemory,
  readLatestAdCampaignLearningForRelease,
  readReleaseAdMetrics,
  readReleaseAdReports,
  readReleaseAdTestHistory,
  readReleaseCampaignHistory
} from "@/lib/repositories/ads";
import {listReleaseAnnotations} from "@/lib/repositories/fan-content";
import {readPlaylists} from "@/lib/repositories/playlists";
import {readShortLinksByReleaseId} from "@/lib/repositories/short-links";
import {prisma} from "@/lib/db/prisma";
import {readRelease} from "@/lib/server/releases";
import {readPromotionCampaign, readReleaseCampaignTimeline} from "@/lib/analytics/campaign-timeline-service";
import {readCampaignSourceSnapshot} from "@/lib/analytics/campaign-source-snapshot";
import {readReleaseRetentionDashboard} from "@/lib/analytics/retention-dashboard";

async function readOptionalCampaignSourceSnapshot(releaseId: string) {
  try {
    return await readCampaignSourceSnapshot(releaseId);
  } catch {
    console.error("[campaign-source-snapshot] Optional canonical source read failed.");
    return null;
  }
}

export async function AdminReleaseWorkspace({
  releaseId,
  artistProfileId,
  manageCampaignId,
  retentionCampaignId,
  retentionRange
}: {
  releaseId: string;
  artistProfileId?: string;
  manageCampaignId?: string;
  retentionCampaignId?: string;
  retentionRange?: string;
}) {
  try {
    const [
      release,
      latestAdLearning,
      adMetrics,
      campaignHistory,
      shortLinks,
      creativePerformanceMemory,
      adPerformanceTimeline,
      linksViewsCount,
      linksViewsWithUtmCount,
      streamingClicksCount,
      reports,
      historicalReports,
      playlists,
      playlistMemberships,
      annotations,
      artist,
      canonicalArtist,
      promotionTimeline,
      campaignSourceSnapshot,
      retentionDashboard
    ] = await Promise.all([
      readRelease(releaseId),
      readLatestAdCampaignLearningForRelease(releaseId),
      readReleaseAdMetrics(releaseId),
      readReleaseCampaignHistory(releaseId),
      readShortLinksByReleaseId(releaseId),
      readCreativePerformanceMemory(releaseId),
      readAdPerformanceTimeline(releaseId),
      prisma.analyticsEvent.count({
        where: {
          page: "links",
          releaseId,
          eventType: "links_page_view"
        }
      }),
      prisma.analyticsEvent.count({
        where: {
          page: "links",
          releaseId,
          eventType: "links_page_view",
          OR: [
            {utmCampaign: {not: ""}},
            {utmContent: {not: ""}}
          ]
        }
      }),
      prisma.analyticsEvent.count({
        where: {
          page: "links",
          releaseId,
          eventType: "links_link_click",
          linkType: {
            in: ["apple-music", "spotify", "youtube-music", "youtube-video"]
          }
        }
      }),
      readReleaseAdReports(releaseId),
      readReleaseAdTestHistory(releaseId),
      readPlaylists({archiveStatus: "active"}),
      prisma.playlistRelease.findMany({where: {releaseId}}),
      listReleaseAnnotations(releaseId),
      artistProfileId
        ? prisma.artistProfile.findUnique({
            where: {id: artistProfileId},
            select: {
              id: true,
              displayName: true,
              featuredItems: {
                where: {releaseId, placement: "HOME"},
                select: {id: true, isStartHere: true},
                take: 1
              },
              releaseCredits: {
                where: {releaseId},
                select: {id: true},
                take: 1
              }
            }
          })
        : Promise.resolve(null),
      prisma.artistProfile.findUnique({where: {slug: "vvviruz"}, select: {id: true}}),
      readReleaseCampaignTimeline(releaseId),
      readOptionalCampaignSourceSnapshot(releaseId),
      readReleaseRetentionDashboard(releaseId, {
        campaignId: retentionCampaignId,
        range: retentionRange
      })
    ]);

    if (
      artistProfileId &&
      (!artist ||
        (release.primary_artist_profile_id !== artistProfileId &&
          artist.featuredItems.length === 0 &&
          artist.releaseCredits.length === 0))
    ) {
      notFound();
    }

    const utmCoverageRate =
      linksViewsCount > 0 ? (linksViewsWithUtmCount / linksViewsCount) * 100 : 0;
    const selectedCampaign = manageCampaignId && promotionTimeline.campaigns.some((campaign) => campaign.id === manageCampaignId)
      ? await readPromotionCampaign(manageCampaignId)
      : null;
    const campaignArtistProfileId = release.primary_artist_profile_id || promotionTimeline.campaigns[0]?.artistProfileId || (release.catalog_scope === "VVVIRUZ" ? canonicalArtist?.id : null) || null;

    return (
      <div className="space-y-6">
        {artist ? (
          <>
          <div>
            <Link
              className="text-sm font-semibold text-muted hover:text-ink"
              href={`/admin/artists/${artist.id}`}
            >
              ← {artist.displayName}
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="status-badge-neutral">Artist release workspace</span>
              <span className="status-badge-neutral">{release.catalog_scope}</span>
            </div>
          </div>
          <ArtistReleasePlacementControl
            artistProfileId={artist.id}
            initialPlacement={
              artist.featuredItems[0]?.isStartHere
                ? "START_HERE"
                : artist.featuredItems.length
                  ? "SUPPORTING"
                  : "NONE"
            }
            releaseId={release.id}
          />
          </>
        ) : null}
        <ReleaseDetailEditor
          adMetrics={adMetrics}
          campaignHistory={campaignHistory}
          initialShortLinks={shortLinks}
          latestAdLearning={latestAdLearning}
          initialRelease={release}
          creativePerformanceMemory={creativePerformanceMemory}
          adPerformanceTimeline={adPerformanceTimeline}
          streamingClicksCount={streamingClicksCount}
          utmCoverageRate={utmCoverageRate}
          reports={reports}
          historicalReports={historicalReports}
          initialPlaylists={playlists}
          initialPlaylistMemberships={playlistMemberships}
          initialAnnotations={annotations}
          managedArtistEditorial={Boolean(artist)}
          backHref={artist ? `/admin/artists/${artist.id}` : "/admin/releases"}
        />
        <ReleaseCampaignTimelineSection
          artistProfileId={campaignArtistProfileId}
          releaseId={releaseId}
          retentionFreshnessLabel={retentionDashboard.freshness.label}
          retentionSelectionState={retentionDashboard.selectionState}
          selectedCampaign={selectedCampaign}
          sourceSnapshot={campaignSourceSnapshot}
          timeline={promotionTimeline}
        />
        <ReleaseRetentionSection data={retentionDashboard} releaseId={releaseId} />
      </div>
    );
  } catch {
    notFound();
  }
}
