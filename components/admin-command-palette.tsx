"use client";

import {useEffect, useMemo, useRef, useState} from "react";
import {useRouter} from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Disc3,
  ExternalLink,
  Globe,
  HardDrive,
  LayoutDashboard,
  Link2,
  Mail,
  Plus,
  Search,
  Sparkles,
  Upload,
  Users,
  X
} from "lucide-react";

export type CommandPaletteRelease = {
  id: string;
  title: string;
  slug: string;
  isPublished: boolean;
};

export type CommandPaletteArtist = {
  id: string;
  displayName: string;
  slug: string;
};

type CommandEntry = {
  id: string;
  group: "Quick Actions" | "Workspaces" | "Releases" | "Artists";
  label: string;
  hint: string;
  href: string;
  external?: boolean;
  icon: typeof Search;
};

const WORKSPACE_ENTRIES: CommandEntry[] = [
  {id: "ws-home", group: "Workspaces", label: "Overview Cockpit", hint: "/admin", href: "/admin", icon: LayoutDashboard},
  {id: "ws-releases", group: "Workspaces", label: "Catalog: Releases", hint: "/admin/releases", href: "/admin/releases", icon: Disc3},
  {id: "ws-anime", group: "Workspaces", label: "Catalog: Anime Rap Hub", hint: "/admin/anime-rap", href: "/admin/anime-rap", icon: Sparkles},
  {id: "ws-appears", group: "Workspaces", label: "Catalog: Appears On", hint: "/admin/appears-on", href: "/admin/appears-on", icon: Disc3},
  {id: "ws-retention", group: "Workspaces", label: "Growth: Retention Overview", hint: "/admin/retention-lab", href: "/admin/retention-lab", icon: BarChart3},
  {id: "ws-adlab", group: "Workspaces", label: "Growth: Ad Lab", hint: "/admin/ad-lab", href: "/admin/ad-lab", icon: BarChart3},
  {id: "ws-imports", group: "Workspaces", label: "Growth: Spotify Imports", hint: "/admin/retention-lab/imports", href: "/admin/retention-lab/imports", icon: Upload},
  {id: "ws-mappings", group: "Workspaces", label: "Growth: Mapping Queue", hint: "/admin/retention-lab/mappings", href: "/admin/retention-lab/mappings", icon: BarChart3},
  {id: "ws-attribution", group: "Workspaces", label: "Growth: Attribution", hint: "/admin/attribution", href: "/admin/attribution", icon: BarChart3},
  {id: "ws-shortlinks", group: "Workspaces", label: "Growth: Short Links", hint: "/admin/short-links", href: "/admin/short-links", icon: Link2},
  {id: "ws-playlists", group: "Workspaces", label: "Growth: Playlists", hint: "/admin/promo/playlists", href: "/admin/promo/playlists", icon: Disc3},
  {id: "ws-barz", group: "Workspaces", label: "Community: Breaking Barz", hint: "/admin/breaking-barz", href: "/admin/breaking-barz", icon: BookOpen},
  {id: "ws-vault", group: "Workspaces", label: "Community: Latest Intel & Vault", hint: "/admin/fan-content", href: "/admin/fan-content", icon: Sparkles},
  {id: "ws-commissions", group: "Workspaces", label: "Community: Commissions", hint: "/admin/commissions", href: "/admin/commissions", icon: Mail},
  {id: "ws-audience", group: "Workspaces", label: "Audience & Email", hint: "/admin/audience", href: "/admin/audience", icon: Mail},
  {id: "ws-artists", group: "Workspaces", label: "Artists & Intake", hint: "/admin/artists", href: "/admin/artists", icon: Users},
  {id: "ws-site", group: "Workspaces", label: "Public Site Settings", hint: "/admin/site", href: "/admin/site", icon: Globe},
  {id: "ws-backups", group: "Workspaces", label: "Backups", hint: "/admin/backups", href: "/admin/backups", icon: HardDrive}
];

const ACTION_ENTRIES: CommandEntry[] = [
  {id: "act-new-release", group: "Quick Actions", label: "Create New Release", hint: "Catalog", href: "/admin/releases/new", icon: Plus},
  {id: "act-import-spotify", group: "Quick Actions", label: "Import Spotify CSV", hint: "Retention Lab", href: "/admin/retention-lab/imports", icon: Upload},
  {id: "act-import-meta", group: "Quick Actions", label: "Import Meta Ads CSV", hint: "Ad Lab", href: "/admin/ad-lab/import", icon: Upload},
  {id: "act-live-site", group: "Quick Actions", label: "Open Live Public Site", hint: "vvviruz.com", href: "/", external: true, icon: ExternalLink}
];

export function AdminCommandPalette({
  artists,
  onClose,
  open,
  releases
}: {
  artists: CommandPaletteArtist[];
  onClose: () => void;
  open: boolean;
  releases: CommandPaletteRelease[];
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const releaseEntries: CommandEntry[] = releases.map((release) => ({
      id: `rel-${release.id}`,
      group: "Releases",
      label: release.title,
      hint: release.isPublished ? `/music/${release.slug}` : "Draft",
      href: `/admin/releases/${release.id}`,
      icon: Disc3
    }));

    const artistEntries: CommandEntry[] = artists.map((artist) => ({
      id: `art-${artist.id}`,
      group: "Artists",
      label: artist.displayName,
      hint: `/artists/${artist.slug}`,
      href: `/admin/artists/${artist.id}`,
      icon: Users
    }));

    return [...ACTION_ENTRIES, ...WORKSPACE_ENTRIES, ...releaseEntries, ...artistEntries];
  }, [artists, releases]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) {
      return [
        ...ACTION_ENTRIES,
        ...WORKSPACE_ENTRIES.slice(0, 8),
        ...allEntries.filter((entry) => entry.group === "Releases").slice(0, 6)
      ];
    }
    return allEntries
      .filter(
        (entry) =>
          entry.label.toLowerCase().includes(term) ||
          entry.hint.toLowerCase().includes(term) ||
          entry.group.toLowerCase().includes(term)
      )
      .slice(0, 18);
  }, [allEntries, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  function activate(entry: CommandEntry) {
    onClose();
    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(entry.href);
  }

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((current) => (filtered.length ? (current + 1) % filtered.length : 0));
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((current) =>
          filtered.length ? (current - 1 + filtered.length) % filtered.length : 0
        );
        return;
      }
      if (event.key === "Enter" && filtered[selectedIndex]) {
        event.preventDefault();
        activate(filtered[selectedIndex]);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <div
        aria-label="Command palette"
        aria-modal="true"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-edge-strong bg-surface shadow-[var(--shadow-modal)]"
        role="dialog"
      >
        <div className="flex items-center gap-3 border-b border-edge px-4 py-3.5">
          <Search className="shrink-0 text-brand-primary" size={18} />
          <input
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a release, artist, tool, or action..."
            ref={inputRef}
            type="text"
            value={query}
          />
          <button
            aria-label="Close search"
            className="rounded-md p-1 text-muted transition hover:bg-surface-hover hover:text-ink"
            onClick={onClose}
            type="button"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              No matching releases, tools, or actions.
            </p>
          ) : (
            <div className="space-y-1">
              {filtered.map((entry, index) => {
                const Icon = entry.icon;
                const isSelected = index === selectedIndex;
                return (
                  <button
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                      isSelected
                        ? "bg-brand-primary-soft text-brand-primary"
                        : "text-secondary hover:bg-surface-hover hover:text-ink"
                    }`}
                    key={entry.id}
                    onClick={() => activate(entry)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    type="button"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon className="shrink-0 opacity-80" size={15} />
                      <span className="truncate text-sm font-semibold">{entry.label}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted">
                      <span className="hidden sm:inline">{entry.hint}</span>
                      <ArrowRight size={13} />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-edge bg-sidebar px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span>Arrows to move · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
