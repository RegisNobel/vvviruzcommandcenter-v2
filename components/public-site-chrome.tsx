import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";

import type {PublicFanUpdate, SiteSettingsRecord} from "@/lib/types";
import {getSiteIconUrl} from "@/lib/site-assets";
import {normalizeExternalUrl} from "@/lib/public-utils";
import {PublicMobileNav} from "@/components/public-mobile-nav";
import {PublicDesktopNav} from "@/components/public-desktop-nav";
import {LatestIntelRail} from "@/components/latest-intel-rail";
import {PublicPreviewProvider} from "@/components/public-quick-preview";

export async function PublicSiteChrome({
  children,
  latestIntel,
  siteSettings
}: {
  children: React.ReactNode;
  latestIntel: PublicFanUpdate[];
  siteSettings: SiteSettingsRecord;
}) {
  const chrome = siteSettings.site_content.chrome;
  const navItems: Array<{href: string; label: string}> = [
    {href: "/", label: chrome.nav_home_label},
    {href: "/music", label: chrome.nav_music_label},
    {href: "/anime-rap", label: "Anime Rap"},
    {href: "/projects", label: chrome.nav_projects_label}
  ];

  if (
    siteSettings.site_content.breaking_barz?.is_enabled &&
    siteSettings.site_content.breaking_barz?.show_in_nav
  ) {
    navItems.push({href: "/breaking-barz", label: chrome.nav_breaking_barz_label});
  }

  navItems.push({href: "/exclusives", label: chrome.nav_exclusive_label});

  if (siteSettings.site_content.vault?.is_enabled) {
    navItems.push({href: "/vault", label: chrome.nav_vault_label});
  }

  if (siteSettings.nav_hubs && siteSettings.nav_hubs.length > 0) {
    for (const hub of siteSettings.nav_hubs) {
      navItems.push({
        href: `/${hub.path}`,
        label: hub.path === "links" ? chrome.nav_links_label : hub.label
      });
    }
  } else {
    navItems.push({href: "/links", label: chrome.nav_links_label});
  }

  navItems.push({href: "/artists", label: chrome.nav_artists_label});
  navItems.push({href: "/about", label: chrome.nav_about_label});
  navItems.push({href: "/commissions", label: chrome.nav_commissions_label});

  const desktopMoreHrefs = new Set([
    ...chrome.desktop_more_hrefs,
    "/links",
    "/artists",
    "/about",
    "/commissions"
  ]);
  desktopMoreHrefs.delete("/anime-rap");
  desktopMoreHrefs.delete("/breaking-barz");
  desktopMoreHrefs.delete("/vault");
  desktopMoreHrefs.delete("/exclusives");

  const desktopPrimaryItems = navItems.filter((item) => !desktopMoreHrefs.has(item.href));
  const desktopMoreItems = navItems.filter((item) => desktopMoreHrefs.has(item.href));

  const socialLinks = (siteSettings.social_links || [])
    .map((item) => ({
      label: item.label,
      url: normalizeExternalUrl(item.url)
    }))
    .filter((item): item is {label: string; url: string} => Boolean(item.label && item.url));

  const contactEmail =
    siteSettings.contact_email?.trim() &&
    !/^(coming soon|tbd|n\/a)$/i.test(siteSettings.contact_email.trim())
      ? siteSettings.contact_email.trim()
      : "contact@vvviruz.com";

  return (
    <PublicPreviewProvider>
      <div className="public-app flex min-h-screen flex-col">
        <header className="public-chrome sticky top-0 z-40 border-b backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <Link className="group flex min-w-0 items-center gap-3" href="/">
              <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[rgba(242,200,91,0.42)] bg-[var(--brand-primary-soft)] transition group-hover:border-[#f2c85b] sm:h-10 sm:w-10">
                <Image
                  alt={
                    chrome.brand_mark_text ||
                    `${siteSettings.artist_name} mark`
                  }
                  className="h-full w-full object-cover"
                  height={40}
                  src={getSiteIconUrl(chrome.brand_mark_file || "logo_header.png")}
                  unoptimized={!chrome.brand_mark_file}
                  width={40}
                />
              </span>
              <div className="min-w-0">
                <p className="public-brand-name truncate text-base font-bold tracking-[-0.02em] sm:text-lg">
                  {siteSettings.artist_name}
                </p>
                <p className="public-brand-subtitle hidden truncate font-mono text-[10px] uppercase tracking-[0.2em] sm:block">
                  {chrome.brand_subtitle_text}
                </p>
              </div>
            </Link>

            <PublicDesktopNav
              moreItems={desktopMoreItems}
              moreLabel={chrome.nav_more_label}
              primaryItems={desktopPrimaryItems}
            />

            <PublicMobileNav items={navItems} />
          </div>
        </header>

        <LatestIntelRail
          configuredHubPaths={(siteSettings.nav_hubs || []).map((hub) => hub.path)}
          ctaLabel={siteSettings.site_content.intel.cta_label}
          items={latestIntel}
          label={siteSettings.site_content.intel.rail_label}
        />

        <main className="public-canvas flex-grow">{children}</main>

        <footer className="mt-auto border-t border-white/[0.08] bg-[#090b10]">
          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.95fr]">
              <div className="space-y-4">
                <p className="text-lg font-bold tracking-tight text-[#f5f3ee]">
                  {siteSettings.artist_name}
                </p>
                <p className="max-w-sm text-sm leading-6 text-[#9aa2ae]">
                  Anime rap and multilingual lyrical hip-hop in English, French, and Spanish.
                  Built for listeners who catch the bars.
                </p>
                <a
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#f2c85b] hover:text-[#ffd970]"
                  href={`mailto:${contactEmail}`}
                >
                  {contactEmail}
                </a>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b]">
                  Explore
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#b2b8c2]">
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/music">Music Catalog</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/anime-rap">Anime Rap Hub</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/projects">Series &amp; Projects</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/breaking-barz">Breaking Barz</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/artists">Collaborators</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b]">
                  Fan Access
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#b2b8c2]">
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/exclusives">Exclusives &amp; Discord</Link></li>
                  {siteSettings.site_content.vault?.is_enabled ? (
                    <li><Link className="transition hover:text-[#f5f3ee]" href="/vault">The Vault ($9.99+ PWYW)</Link></li>
                  ) : null}
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/links">On Repeat</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/about">About</Link></li>
                  <li><Link className="transition hover:text-[#f5f3ee]" href="/commissions">Commissions</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2c85b]">
                  Follow
                </p>
                {socialLinks.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-sm text-[#b2b8c2]">
                    {socialLinks.map((social) => (
                      <li key={social.url}>
                        <a
                          className="inline-flex items-center gap-1.5 transition hover:text-[#f2c85b]"
                          href={social.url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-[#8b94a3]">
                    Follow @vvviruz across streaming &amp; socials.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#8b94a3]">
              <p>{chrome.footer_copyright_text}</p>
              <p className="font-mono uppercase tracking-[0.16em] text-[#7b8390]">
                Glorious Infection
              </p>
            </div>
          </div>
        </footer>
      </div>
    </PublicPreviewProvider>
  );
}
