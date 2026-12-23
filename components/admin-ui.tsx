"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

export type AdminTabItem = {
  href: string;
  label: string;
  exact?: boolean;
  badge?: number;
};

export function AdminWorkspaceTabs({
  ariaLabel,
  items
}: {
  ariaLabel: string;
  items: AdminTabItem[];
}) {
  const pathname = usePathname();

  return (
    <div className="border-b border-edge bg-sidebar/60 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label={ariaLabel}
          className="mobile-scroll-x -mb-px flex items-center gap-1"
        >
          {items.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-xs font-semibold transition sm:text-sm",
                  isActive
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-muted hover:border-edge-strong hover:text-ink"
                )}
                href={item.href}
                key={item.href}
              >
                <span>{item.label}</span>
                {typeof item.badge === "number" && item.badge > 0 ? (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none",
                      isActive
                        ? "bg-brand-primary text-inverse"
                        : "bg-surface-elevated text-secondary"
                    )}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export const CATALOG_TABS: AdminTabItem[] = [
  {href: "/admin/releases", label: "Releases", exact: true},
  {href: "/admin/anime-rap", label: "Anime Rap Hub"},
  {href: "/admin/appears-on", label: "Appears On"},
  {href: "/admin/releases/roadmap", label: "Roadmap"}
];

export const GROWTH_TABS: AdminTabItem[] = [
  {href: "/admin/retention-lab", label: "Retention Overview", exact: true},
  {href: "/admin/ad-lab", label: "Ad Lab"},
  {href: "/admin/retention-lab/imports", label: "Spotify Imports"},
  {href: "/admin/retention-lab/mappings", label: "Mapping Queue"},
  {href: "/admin/retention-lab/campaigns", label: "Campaigns"},
  {href: "/admin/attribution", label: "Attribution"},
  {href: "/admin/short-links", label: "Short Links"},
  {href: "/admin/promo/playlists", label: "Playlists"}
];

export const COMMUNITY_TABS: AdminTabItem[] = [
  {href: "/admin/breaking-barz", label: "Breaking Barz"},
  {href: "/admin/fan-content", label: "Intel & Vault"},
  {href: "/admin/commissions", label: "Commissions"}
];

export const OPS_TABS: AdminTabItem[] = [
  {href: "/admin/site", label: "Public Site"},
  {href: "/admin/artists", label: "Artists"},
  {href: "/admin/backups", label: "Backups"}
];
