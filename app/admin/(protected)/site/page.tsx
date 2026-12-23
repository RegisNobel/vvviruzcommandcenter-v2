export const dynamic = "force-dynamic";

import Link from "next/link";
import {ArrowRight} from "lucide-react";

import {ReleaseCategorySettingsPanel} from "@/components/release-category-settings-panel";
import {SiteSettingsEditor} from "@/components/site-settings-editor";
import {SiteSettingsSectionNavigation} from "@/components/site-settings-section-navigation";
import {prisma} from "@/lib/db/prisma";
import {LinkHubsSettingsPanel} from "@/components/link-hubs-settings-panel";
import {listReleaseCategories} from "@/lib/repositories/release-categories";
import {readReleaseSummaries} from "@/lib/repositories/releases";
import {readSiteSettings} from "@/lib/repositories/site-settings";
import {readLinkHubs} from "@/lib/repositories/link-hubs";
import {
  listExclusiveArtFiles,
  listExclusiveTrackFiles,
  listSiteIconFiles
} from "@/lib/server/storage";

export default async function AdminSitePage() {
  const [
    siteSettings,
    releaseSummaries,
    releaseCategories,
    siteIconOptions,
    exclusiveTrackFileOptions,
    exclusiveTrackArtOptions,
    linkHubs
  ] = await Promise.all([
    readSiteSettings(),
    readReleaseSummaries(),
    listReleaseCategories(),
    listSiteIconFiles(),
    listExclusiveTrackFiles(),
    listExclusiveArtFiles(),
    readLinkHubs()
  ]);

  const vaultAssignments = await prisma.releaseCategoryAssignment.findMany({
    where: {category: {slug: "vault"}},
    select: {releaseId: true}
  });
  const vaultReleaseIds = vaultAssignments.map((a: {releaseId: string}) => a.releaseId);

  return (
    <main className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1600px] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0 space-y-6">
          <SiteSettingsEditor
            exclusiveTrackArtOptions={exclusiveTrackArtOptions}
            exclusiveTrackFileOptions={exclusiveTrackFileOptions}
            initialSiteSettings={siteSettings}
            releaseCategories={releaseCategories}
            releaseOptions={releaseSummaries}
            siteIconOptions={siteIconOptions}
            vaultReleaseIds={vaultReleaseIds}
          />

          <LinkHubsSettingsPanel
            initialHubs={linkHubs}
            releaseOptions={releaseSummaries}
          />

          <ReleaseCategorySettingsPanel
            approvedProjectSlugs={siteSettings.site_content.projects.approved_slugs}
            initialCategories={releaseCategories}
            releaseOptions={releaseSummaries}
          />

          <section className="command-surface grid gap-4 p-5 sm:grid-cols-3">
            {[
              {
                href: "/admin/promo/playlists",
                title: "Playlists",
                desc: "Manage playlist funnels and release ordering in Growth."
              },
              {
                href: "/admin/appears-on",
                title: "Appears On",
                desc: "Manage guest features and collaborations in Catalog."
              },
              {
                href: "/admin/fan-content",
                title: "Vault Drops & Intel",
                desc: "Manage site-exclusive $9.99+ Vault songs and Latest Intel."
              }
            ].map((item) => (
              <Link
                className="flex flex-col justify-between gap-3 rounded-xl border border-edge bg-input p-4 transition hover:border-[rgba(242,200,91,0.45)] hover:bg-surface-hover"
                href={item.href}
                key={item.href}
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary">
                  Open <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </section>
        </div>
        <SiteSettingsSectionNavigation variant="rail" />
      </div>
    </main>
  );
}
