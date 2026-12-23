"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {
  BarChart3,
  BookOpen,
  Disc3,
  ExternalLink,
  Globe,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  Users,
  X
} from "lucide-react";

import {
  AdminCommandPalette,
  type CommandPaletteArtist,
  type CommandPaletteRelease
} from "@/components/admin-command-palette";
import {
  AdminWorkspaceTabs,
  CATALOG_TABS,
  COMMUNITY_TABS,
  GROWTH_TABS,
  OPS_TABS
} from "@/components/admin-ui";
import {cn} from "@/lib/utils";

type NavWorkspace = {
  key: "overview" | "catalog" | "growth" | "community" | "audience" | "ops";
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
};

function getActiveWorkspace(pathname: string): NavWorkspace["key"] {
  if (pathname === "/admin") return "overview";
  if (
    pathname.startsWith("/admin/releases") ||
    pathname.startsWith("/admin/anime-rap") ||
    pathname.startsWith("/admin/appears-on")
  ) {
    return "catalog";
  }
  if (
    pathname.startsWith("/admin/retention-lab") ||
    pathname.startsWith("/admin/ad-lab") ||
    pathname.startsWith("/admin/attribution") ||
    pathname.startsWith("/admin/short-links") ||
    pathname.startsWith("/admin/promo") ||
    pathname.startsWith("/admin/copy-lab")
  ) {
    return "growth";
  }
  if (
    pathname.startsWith("/admin/breaking-barz") ||
    pathname.startsWith("/admin/fan-content") ||
    pathname.startsWith("/admin/commissions")
  ) {
    return "community";
  }
  if (pathname.startsWith("/admin/audience")) {
    return "audience";
  }
  return "ops";
}

export function CommandCenterNav({
  artists = [],
  badges = {},
  releases = []
}: {
  artists?: CommandPaletteArtist[];
  badges?: {
    unmatchedMappings?: number;
    pendingBarz?: number;
    openCommissions?: number;
  };
  releases?: CommandPaletteRelease[];
}) {
  const pathname = usePathname();
  const activeWorkspace = getActiveWorkspace(pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const communityBadge = (badges.pendingBarz ?? 0) + (badges.openCommissions ?? 0);
  const growthBadge = badges.unmatchedMappings ?? 0;

  const primaryWorkspaces: NavWorkspace[] = [
    {key: "overview", href: "/admin", label: "Overview", icon: LayoutDashboard},
    {key: "catalog", href: "/admin/releases", label: "Catalog", icon: Disc3},
    {key: "growth", href: "/admin/retention-lab", label: "Growth & Ads", icon: BarChart3, badge: growthBadge},
    {key: "community", href: "/admin/breaking-barz", label: "Community", icon: BookOpen, badge: communityBadge},
    {key: "audience", href: "/admin/audience", label: "Audience", icon: Mail}
  ];

  const opsItems = [
    {href: "/admin/artists", label: "Artists", icon: Users},
    {href: "/admin/site", label: "Site Settings", icon: Globe},
    {href: "/admin/backups", label: "Backups", icon: HardDrive}
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const growthTabsWithBadges = GROWTH_TABS.map((tab) =>
    tab.href === "/admin/retention-lab/mappings"
      ? {...tab, badge: badges.unmatchedMappings}
      : tab
  );
  const communityTabsWithBadges = COMMUNITY_TABS.map((tab) => {
    if (tab.href === "/admin/breaking-barz") return {...tab, badge: badges.pendingBarz};
    if (tab.href === "/admin/commissions") return {...tab, badge: badges.openCommissions};
    return tab;
  });

  const contextualTabs =
    activeWorkspace === "catalog"
      ? {ariaLabel: "Catalog sections", items: CATALOG_TABS}
      : activeWorkspace === "growth"
        ? {ariaLabel: "Growth and analytics sections", items: growthTabsWithBadges}
        : activeWorkspace === "community"
          ? {ariaLabel: "Community and drops sections", items: communityTabsWithBadges}
          : activeWorkspace === "ops"
            ? {ariaLabel: "Site and operations sections", items: OPS_TABS}
            : null;

  return (
    <>
      <AdminCommandPalette
        artists={artists}
        onClose={() => setPaletteOpen(false)}
        open={paletteOpen}
        releases={releases}
      />

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 border-b border-edge bg-sidebar/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <Link className="flex min-w-0 items-center gap-2.5" href="/admin">
            <span className="shrink-0 rounded-md bg-brand-primary px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse">
              CMD
            </span>
            <p className="truncate text-sm font-bold tracking-tight text-ink">
              vvviruz ops
            </p>
          </Link>

          <div className="flex items-center gap-2">
            <button
              aria-label="Open quick search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-edge bg-surface-elevated text-secondary transition hover:border-edge-strong hover:text-ink"
              onClick={() => setPaletteOpen(true)}
              type="button"
            >
              <Search size={16} />
            </button>
            <button
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-edge bg-surface-elevated text-secondary transition hover:border-edge-strong hover:text-ink"
              onClick={() => setMobileMenuOpen((open) => !open)}
              type="button"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav
            aria-label="Admin mobile navigation"
            className="space-y-4 border-t border-edge bg-sidebar px-4 py-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {primaryWorkspaces.map((item) => {
                const Icon = item.icon;
                const isActive = activeWorkspace === item.key;
                return (
                  <Link
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition",
                      isActive
                        ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                        : "border-edge bg-surface text-secondary hover:text-ink"
                    )}
                    href={item.href}
                    key={item.key}
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={14} />
                      {item.label}
                    </span>
                    {item.badge && item.badge > 0 ? (
                      <span className="rounded-full bg-brand-primary px-1.5 py-0.5 font-mono text-[10px] font-bold text-inverse">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-edge pt-3">
              {opsItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition",
                      isActive
                        ? "border-[rgba(242,200,91,0.45)] bg-brand-primary-soft text-brand-primary"
                        : "border-edge bg-surface text-secondary hover:text-ink"
                    )}
                    href={item.href}
                    key={item.href}
                  >
                    <Icon size={13} />
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-edge pt-3">
              <Link
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-brand-primary"
                href="/"
                target="_blank"
              >
                Live Site <ExternalLink size={12} />
              </Link>
              <form action="/admin/logout" method="post">
                <button className="action-button-danger !w-auto px-3 py-1.5 text-xs" type="submit">
                  <LogOut size={13} /> Logout
                </button>
              </form>
            </div>
          </nav>
        ) : null}
      </header>

      {/* Desktop Calm Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-edge bg-sidebar px-4 py-5 lg:flex lg:flex-col lg:justify-between">
        <div className="flex min-h-0 flex-col gap-5">
          <div className="flex items-center justify-between gap-2 pb-1">
            <Link className="flex items-center gap-3" href="/admin">
              <span className="shrink-0 rounded-md bg-brand-primary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse">
                CMD
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-ink">
                  vvviruz ops
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Command Center
                </p>
              </div>
            </Link>
          </div>

          <button
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-edge bg-input px-3 py-2 text-xs text-muted transition hover:border-edge-strong hover:text-ink"
            onClick={() => setPaletteOpen(true)}
            type="button"
          >
            <span className="flex items-center gap-2">
              <Search size={13} />
              <span>Quick jump...</span>
            </span>
            <kbd className="rounded border border-edge bg-surface px-1.5 py-0.5 font-mono text-[10px] text-secondary">
              Ctrl K
            </kbd>
          </button>

          <nav aria-label="Admin desktop navigation" className="flex flex-col gap-1 overflow-y-auto pr-1">
            <p className="px-3 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Workspaces
            </p>
            {primaryWorkspaces.map((item) => {
              const Icon = item.icon;
              const isActive = activeWorkspace === item.key;

              return (
                <Link
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm font-semibold transition",
                    isActive
                      ? "border-[rgba(242,200,91,0.4)] bg-brand-primary-soft text-brand-primary"
                      : "border-transparent text-secondary hover:bg-surface-elevated hover:text-ink"
                  )}
                  href={item.href}
                  key={item.key}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="shrink-0 opacity-85" size={16} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold leading-none",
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

            <p className="mt-5 px-3 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Site &amp; Ops
            </p>
            {opsItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm font-semibold transition",
                    isActive
                      ? "border-[rgba(242,200,91,0.4)] bg-brand-primary-soft text-brand-primary"
                      : "border-transparent text-secondary hover:bg-surface-elevated hover:text-ink"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  <Icon className="shrink-0 opacity-85" size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-edge pt-4">
          <Link
            className="flex w-full items-center justify-between rounded-lg border border-edge bg-surface px-3 py-2 text-xs font-semibold text-secondary transition hover:border-[rgba(242,200,91,0.4)] hover:text-brand-primary"
            href="/"
            target="_blank"
          >
            <span>View Live Site</span>
            <ExternalLink size={13} />
          </Link>
          <form action="/admin/logout" className="w-full" method="post">
            <button className="action-button-danger w-full px-4 py-2 text-xs" type="submit">
              <LogOut size={13} />
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Contextual Sub-Workspace Tabs */}
      {contextualTabs ? (
        <div className="lg:pl-64">
          <AdminWorkspaceTabs
            ariaLabel={contextualTabs.ariaLabel}
            items={contextualTabs.items}
          />
        </div>
      ) : null}
    </>
  );
}
