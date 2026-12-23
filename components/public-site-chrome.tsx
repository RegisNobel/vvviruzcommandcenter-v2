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
import {
  FooterBackToTopButton,
  FooterEmailChip
} from "@/components/public-footer-actions";

const DEFAULT_BRAND_MARK_FILES = new Set([
  "",
  "logo.png",
  "logo_header.png",
  "logo_header.webp",
  "vvviruz-emblem.png"
]);

function resolveBrandMarkSrc(brandMarkFile: string | undefined) {
  const raw = (brandMarkFile ?? "").trim();
  const baseName = raw.split("/").pop()?.toLowerCase() ?? "";
  if (!raw || DEFAULT_BRAND_MARK_FILES.has(baseName)) {
    return "/vvviruz-emblem.png";
  }
  if (/^https?:\/\//i.test(raw) || raw.startsWith("/")) {
    return raw;
  }
  return getSiteIconUrl(raw);
}

type FooterSocialKey = "spotify" | "youtube" | "instagram" | "x" | "tiktok" | "discord" | "other";

function detectSocialPlatform(label: string, url: string): FooterSocialKey {
  const hay = `${label} ${url}`.toLowerCase();
  if (hay.includes("spotify")) return "spotify";
  if (hay.includes("youtube") || hay.includes("youtu.be")) return "youtube";
  if (hay.includes("instagram")) return "instagram";
  if (hay.includes("x.com") || hay.includes("twitter") || hay.trim() === "x") return "x";
  if (hay.includes("tiktok")) return "tiktok";
  if (hay.includes("discord")) return "discord";
  return "other";
}

function SocialGlyph({platform}: {platform: FooterSocialKey}) {
  switch (platform) {
    case "x":
      return (
        <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "instagram":
      return (
        <svg aria-hidden="true" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "tiktok":
      return (
        <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "spotify":
      return (
        <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      );
    case "discord":
      return (
        <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    default:
      return <ArrowUpRight size={13} />;
  }
}

const DEFAULT_FOOTER_SOCIALS: Array<{
  platform: FooterSocialKey;
  label: string;
  url: string;
}> = [
  {platform: "youtube", label: "YouTube", url: "https://www.youtube.com/@vvviruz"},
  {platform: "instagram", label: "Instagram", url: "https://instagram.com/vvviruz_"},
  {platform: "x", label: "X / Twitter", url: "https://x.com/vvviruz_"},
  {platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@vvviruz"},
  {platform: "discord", label: "Discord", url: "https://discord.gg/jqxUsYmHRu"}
];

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
  const brandMarkSrc = resolveBrandMarkSrc(chrome.brand_mark_file);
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

  // Merge configured site social links with verified defaults so X / Twitter is always included
  const configuredSocials = (siteSettings.social_links || [])
    .map((item) => {
      const url = normalizeExternalUrl(item.url);
      if (!item.label?.trim() || !url) return null;
      return {
        platform: detectSocialPlatform(item.label, url),
        label: item.label.trim(),
        url
      };
    })
    .filter((item): item is {platform: FooterSocialKey; label: string; url: string} =>
      Boolean(item)
    );

  const seenPlatforms = new Set<FooterSocialKey>(
    configuredSocials.map((item) => item.platform).filter((p) => p !== "other")
  );
  const footerSocials = [
    ...configuredSocials,
    ...DEFAULT_FOOTER_SOCIALS.filter((item) => !seenPlatforms.has(item.platform))
  ];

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
              <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[rgba(242,200,91,0.45)] bg-black shadow-[0_0_16px_rgba(242,200,91,0.12)] transition group-hover:border-[#f2c85b] sm:h-11 sm:w-11">
                <Image
                  alt={
                    chrome.brand_mark_text ||
                    `${siteSettings.artist_name} emblem`
                  }
                  className="h-full w-full object-cover"
                  height={44}
                  priority
                  src={brandMarkSrc}
                  width={44}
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

        <footer className="relative mt-auto overflow-hidden border-t border-white/[0.08] bg-[#080a0f]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(242,200,91,0.55),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full bg-[rgba(242,200,91,0.06)] blur-3xl"
          />

          <div className="relative mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            {/* Top Band: Emblem + Identity + Tactile Social Pills */}
            <div className="flex flex-col gap-6 border-b border-white/[0.07] pb-9 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <Link
                  className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[rgba(242,200,91,0.45)] bg-black shadow-[0_0_24px_rgba(242,200,91,0.14)] transition hover:border-[#f2c85b]"
                  href="/"
                >
                  <Image
                    alt={`${siteSettings.artist_name} emblem`}
                    className="h-full w-full object-cover"
                    height={48}
                    src={brandMarkSrc}
                    width={48}
                  />
                </Link>
                <div>
                  <p className="text-xl font-bold tracking-[-0.03em] text-[#f5f3ee]">
                    {siteSettings.artist_name}
                  </p>
                  <p className="mt-0.5 text-sm text-[#9aa2ae]">
                    Anime rap &amp; multilingual hip-hop in English, French, and Spanish.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {footerSocials.map((social) => (
                  <a
                    className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101319] px-3.5 py-2 text-xs font-semibold text-[#d4dae3] transition hover:-translate-y-0.5 hover:border-[rgba(242,200,91,0.55)] hover:bg-[rgba(242,200,91,0.1)] hover:text-[#f2c85b]"
                    href={social.url}
                    key={`${social.platform}-${social.url}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="text-[#f2c85b] transition group-hover:scale-110">
                      <SocialGlyph platform={social.platform} />
                    </span>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Middle Grid: Clean Links + Direct Access Card */}
            <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_1fr_1.25fr] lg:items-start">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2c85b]">
                  Catalog
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#b8c0cc]">
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/music">
                      Music Catalog
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/anime-rap">
                      Anime Rap Hub
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/projects">
                      Series &amp; Projects
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/breaking-barz">
                      Breaking Barz
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/artists">
                      Collaborators
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2c85b]">
                  Explore
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#b8c0cc]">
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/exclusives">
                      Exclusives &amp; Discord
                    </Link>
                  </li>
                  {siteSettings.site_content.vault?.is_enabled ? (
                    <li>
                      <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/vault">
                        The Vault
                        <span className="rounded-full border border-[rgba(242,200,91,0.35)] bg-[rgba(242,200,91,0.1)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f2c85b]">
                          $9.99+
                        </span>
                      </Link>
                    </li>
                  ) : null}
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/links">
                      On Repeat
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/about">
                      About vvviruz
                    </Link>
                  </li>
                  <li>
                    <Link className="inline-flex items-center gap-1.5 transition hover:text-[#f5f3ee]" href="/commissions">
                      Commissions
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Direct Fan Access + Contact Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#101319] p-5 sm:p-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2c85b]">
                  Command Center
                </p>
                <p className="mt-2 text-base font-bold text-[#f5f3ee]">
                  Unreleased previews, exclusive Vault tracks, and Discord.
                </p>
                <p className="mt-1.5 text-xs leading-5 text-[#9aa2ae]">
                  Free early previews live in Exclusives. Site-only tracks live in The Vault (pay what you want, $9.99 minimum).
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    className="public-action-primary !px-4 !py-2 text-xs"
                    href="/exclusives"
                  >
                    Exclusives
                    <ArrowUpRight size={14} />
                  </Link>
                  {siteSettings.site_content.vault?.is_enabled ? (
                    <Link
                      className="public-action-secondary !px-4 !py-2 text-xs"
                      href="/vault"
                    >
                      Open The Vault
                    </Link>
                  ) : null}
                </div>
                <div className="mt-4 border-t border-white/[0.07]">
                  <FooterEmailChip email={contactEmail} />
                </div>
              </div>
            </div>

            {/* Bottom Utility Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#8b94a3]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <p>{chrome.footer_copyright_text}</p>
                <span aria-hidden="true" className="hidden text-white/15 sm:inline">|</span>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7b8390]">
                  Glorious Infection 🦠
                </p>
              </div>
              <FooterBackToTopButton />
            </div>
          </div>
        </footer>
      </div>
    </PublicPreviewProvider>
  );
}
