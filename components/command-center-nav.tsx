"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {Fragment, useState, useEffect} from "react";

import {cn} from "@/lib/utils";

const navItems = [
  {href: "/admin/releases", label: "Releases"},
  {href: "/admin/artists", label: "Artists"},
  {href: "/admin/promo", label: "Growth & Promo"},
  {href: "/admin/audience", label: "Audience"},
  {href: "/admin/site", label: "Public Site"},
  {href: "/admin/anime-rap", label: "Anime Rap Hub"},
  {href: "/admin/fan-content", label: "Fan Content"},
  {href: "/admin/breaking-barz", label: "Breaking Barz"},
  {href: "/admin/commissions", label: "Commissions"},
  {href: "/admin/backups", label: "Backups"}
];

type PromoSubItem = {href: string; label: string; section?: string};

const promoSubItems: PromoSubItem[] = [
  {href: "/admin/retention-lab", label: "Overview", section: "Retention & Ads"},
  {href: "/admin/ad-lab", label: "Ad Lab"},
  {href: "/admin/retention-lab/imports", label: "Spotify Imports"},
  {href: "/admin/retention-lab/mappings", label: "Mapping Queue"},
  {href: "/admin/retention-lab/campaigns", label: "Campaigns"},
  {href: "/admin/promo", label: "Promo Home", section: "Promo Tools"},
  {href: "/admin/copy-lab", label: "Copy Lab"},
  {href: "/admin/short-links", label: "Short Links"},
  {href: "/admin/attribution", label: "Attribution"},
  {href: "/admin/promo/playlists", label: "Playlists"}
];

function isPromoSubItemActive(pathname: string, href: string) {
  if (href === "/admin/promo" || href === "/admin/retention-lab") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CommandCenterNav() {
  const pathname = usePathname();

  const isPromoRoute =
    pathname === "/admin/promo" ||
    pathname.startsWith("/admin/promo/") ||
    pathname === "/admin/copy-lab" ||
    pathname.startsWith("/admin/copy-lab/") ||
    pathname === "/admin/short-links" ||
    pathname.startsWith("/admin/short-links/") ||
    pathname === "/admin/ad-lab" ||
    pathname.startsWith("/admin/ad-lab/") ||
    pathname === "/admin/attribution" ||
    pathname.startsWith("/admin/attribution/") ||
    pathname === "/admin/retention-lab" ||
    pathname.startsWith("/admin/retention-lab/");

  const [isPromoExpanded, setIsPromoExpanded] = useState(isPromoRoute);

  useEffect(() => {
    if (isPromoRoute) {
      setIsPromoExpanded(true);
    }
  }, [pathname, isPromoRoute]);

  return (
    <>
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 border-b border-edge bg-sidebar/95 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-[1440px] flex-col items-stretch gap-2.5 px-3 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link className="flex min-w-0 items-center gap-2.5" href="/admin/releases">
              <span className="shrink-0 rounded bg-brand-primary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse">
                CMD
              </span>
              <p className="truncate text-sm font-bold tracking-tight text-ink">
                vvviruz command center
              </p>
            </Link>
            <form action="/admin/logout" className="shrink-0" method="post">
              <button className="action-button-danger px-3 py-1.5 text-xs">
                Logout
              </button>
            </form>
          </div>

          <nav aria-label="Admin mobile navigation" className="mobile-scroll-x flex items-center gap-1.5">
            {navItems.map((item) => {
              const isPromo = item.href === "/admin/promo";
              const isActive = isPromo
                ? isPromoRoute
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (isPromo) {
                return (
                  <button
                    aria-controls="admin-promo-mobile-menu"
                    aria-expanded={isPromoExpanded}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-semibold transition",
                      isActive
                        ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                        : "border-edge bg-surface-elevated text-secondary hover:border-edge-strong hover:text-primary"
                    )}
                    key={item.href}
                    onClick={() => setIsPromoExpanded(!isPromoExpanded)}
                    type="button"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] opacity-70">{isPromoExpanded ? "-" : "+"}</span>
                  </button>
                );
              }

              return (
                <Link
                  className={cn(
                    "shrink-0 rounded-md border px-3 py-1.5 text-xs font-semibold transition",
                    isActive
                      ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                      : "border-edge bg-surface-elevated text-secondary hover:border-edge-strong hover:text-primary"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {isPromoExpanded ? (
            <nav
              aria-label="Promo tools"
              className="grid grid-cols-2 gap-1.5 rounded-lg border border-edge bg-input p-2 sm:grid-cols-3"
              id="admin-promo-mobile-menu"
            >
              {promoSubItems.map((sub) => {
                const isSubActive = isPromoSubItemActive(pathname, sub.href);
                return (
                  <Fragment key={sub.href}>
                    {sub.section ? (
                      <p className="col-span-2 px-1 pt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:col-span-3">
                        {sub.section}
                      </p>
                    ) : null}
                    <Link
                      className={cn(
                        "rounded-md border px-3 py-2 text-center text-xs font-semibold transition",
                        isSubActive
                          ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                          : "border-edge bg-surface-elevated text-secondary hover:border-edge-strong hover:text-primary"
                      )}
                      href={sub.href}
                    >
                      {sub.label}
                    </Link>
                  </Fragment>
                );
              })}
            </nav>
          ) : null}
        </div>
      </header>

      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-edge bg-sidebar px-4 py-5 lg:flex lg:flex-col lg:justify-between">
        <div className="flex min-h-0 flex-col gap-5">
          <div className="border-b border-edge pb-4">
            <Link className="flex items-center gap-3" href="/admin/releases">
              <span className="shrink-0 rounded bg-brand-primary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse">
                CMD
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-ink">
                  vvviruz command
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Artist Ops Console
                </p>
              </div>
            </Link>
          </div>

          <nav aria-label="Admin desktop navigation" className="flex flex-col gap-1.5 overflow-y-auto pr-1">
            {navItems.map((item) => {
              const isPromo = item.href === "/admin/promo";
              const isActive = isPromo
                ? isPromoRoute
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (isPromo) {
                return (
                  <div className="flex flex-col gap-1 shrink-0" key={item.href}>
                    <button
                      className={cn(
                        "flex w-full items-center justify-between rounded-md border px-3.5 py-2 text-left text-sm font-semibold transition",
                        isActive
                          ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                          : "border-transparent bg-transparent text-secondary hover:border-edge hover:bg-surface-elevated hover:text-primary"
                      )}
                      onClick={() => setIsPromoExpanded(!isPromoExpanded)}
                      type="button"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs opacity-70">{isPromoExpanded ? "-" : "+"}</span>
                    </button>
                    {isPromoExpanded ? (
                      <div className="ml-3 flex flex-col gap-1 border-l border-edge pl-3 pt-1">
                        {promoSubItems.map((sub) => {
                          const isSubActive = isPromoSubItemActive(pathname, sub.href);
                          return (
                            <Fragment key={sub.href}>
                              {sub.section ? (
                                <p className="px-2 pt-2 pb-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                                  {sub.section}
                                </p>
                              ) : null}
                              <Link
                                className={cn(
                                  "block rounded-md border px-3 py-1.5 text-xs font-semibold transition",
                                  isSubActive
                                    ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                                    : "border-transparent text-secondary hover:border-edge hover:bg-surface-elevated hover:text-primary"
                                )}
                                href={sub.href}
                              >
                                {sub.label}
                              </Link>
                            </Fragment>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  className={cn(
                    "block w-full shrink-0 rounded-md border px-3.5 py-2 text-left text-sm font-semibold transition",
                    isActive
                      ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                      : "border-transparent bg-transparent text-secondary hover:border-edge hover:bg-surface-elevated hover:text-primary"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-edge pt-4">
          <form action="/admin/logout" className="w-full" method="post">
            <button className="action-button-danger w-full px-4 py-2 text-xs">
              Logout
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
