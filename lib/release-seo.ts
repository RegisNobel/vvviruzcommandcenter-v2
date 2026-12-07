import type {FeaturedArtistCredit} from "@/lib/types";
import {slugify} from "@/lib/utils";

const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeVideoId(value: string | null | undefined): string {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return "";
  if (YOUTUBE_ID_RE.test(raw)) return raw;

  try {
    const parsed = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\/+/, "").split("/")[0] || "";
      return YOUTUBE_ID_RE.test(id) ? id : "";
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v") || "";
      if (YOUTUBE_ID_RE.test(v)) return v;
      const parts = parsed.pathname.split("/").filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
      if (embedIdx >= 0 && parts[embedIdx + 1] && YOUTUBE_ID_RE.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return "";
  }
  return "";
}

export function normalizeFeaturedArtists(input: unknown): FeaturedArtistCredit[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const results: FeaturedArtistCredit[] = [];

  for (const item of input) {
    if (!item || typeof item !== "object") continue;
    const rawName = "name" in item && typeof item.name === "string" ? item.name.trim() : "";
    if (!rawName) continue;
    const key = rawName.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const rawUrl = "url" in item && typeof item.url === "string" ? item.url.trim() : "";
    const normalizedUrl =
      rawUrl && (rawUrl.startsWith("http://") || rawUrl.startsWith("https://") || rawUrl.startsWith("/"))
        ? rawUrl
        : rawUrl
          ? `https://${rawUrl}`
          : undefined;

    results.push(normalizedUrl ? {name: rawName, url: normalizedUrl} : {name: rawName});
    if (results.length >= 12) break;
  }

  return results;
}

export function parseStoredFeaturedArtists(raw: string | null | undefined): FeaturedArtistCredit[] {
  if (!raw || !raw.trim()) return [];
  try {
    return normalizeFeaturedArtists(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function serializeFeaturedArtists(credits: FeaturedArtistCredit[] | undefined): string {
  return JSON.stringify(normalizeFeaturedArtists(credits ?? []));
}

export function buildSuggestedSeoSlug(
  title: string,
  options?: {characterFocus?: string; animeFranchise?: string}
): string {
  const cleanTitle = title.trim();
  const baseSlug = slugify(cleanTitle);
  const keyword = (options?.characterFocus?.trim() || options?.animeFranchise?.trim() || "").trim();
  if (!keyword) {
    return baseSlug || "untitled-release";
  }
  const keywordSlug = slugify(keyword);
  if (!keywordSlug || baseSlug.includes(keywordSlug)) {
    return baseSlug || keywordSlug || "untitled-release";
  }
  const firstToken = keywordSlug.split("-")[0];
  if (firstToken && baseSlug.includes(firstToken)) {
    return baseSlug;
  }
  return slugify(`${cleanTitle} ${keyword} rap`) || baseSlug || "untitled-release";
}

export function deriveReleaseLanguages(release: {
  languages?: string[];
  lyrics_en?: string;
  lyrics_fr?: string;
  lyrics_es?: string;
}): string[] {
  const codes = new Set<string>();
  if (release.lyrics_en?.trim()) codes.add("en");
  if (release.lyrics_fr?.trim()) codes.add("fr");
  if (release.lyrics_es?.trim()) codes.add("es");

  for (const lang of release.languages ?? []) {
    const lower = lang.trim().toLowerCase();
    if (lower === "en" || lower.includes("english")) codes.add("en");
    else if (lower === "fr" || lower.includes("french") || lower.includes("français")) codes.add("fr");
    else if (lower === "es" || lower.includes("spanish") || lower.includes("español")) codes.add("es");
    else if (lower) codes.add(lang.trim());
  }

  return Array.from(codes);
}
