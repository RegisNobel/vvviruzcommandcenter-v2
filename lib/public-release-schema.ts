import "server-only";

import type {PublicReleaseCategory, PublicReleaseRecord} from "@/lib/types";
import {getPublicProjectPath, getPublicProjectSeriesId} from "@/lib/public-projects";
import {
  getPublicHttpUrl,
  getPublicSiteBaseUrl,
  getPublicSiteUrl
} from "@/lib/public-site-url";
import {
  getPublicReleaseDiscoveryMetadata,
  parseCollaborators
} from "@/lib/public-utils";
import {deriveReleaseLanguages, extractYouTubeVideoId} from "@/lib/release-seo";
import {stringifyJsonLd} from "@/lib/json-ld";
import {PUBLIC_MUSIC_GROUP_ID} from "@/lib/public-site-schema";

type JsonObject = Record<string, unknown>;

type PublicReleaseJsonLdInput = {
  artistName: string;
  projectCategories?: PublicReleaseCategory[];
  release: PublicReleaseRecord;
};

function compactObject<T extends JsonObject>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => {
      if (entry === null || entry === undefined || entry === "") {
        return false;
      }

      if (Array.isArray(entry)) {
        return entry.length > 0;
      }

      return true;
    })
  ) as T;
}

export {stringifyJsonLd};

export function buildPublicReleaseJsonLd({
  artistName,
  projectCategories = [],
  release
}: PublicReleaseJsonLdInput) {
  const categories = release.categories ?? [];
  const genres = release.genres ?? [];
  const moods = release.moods ?? [];
  const themes = release.themes ?? [];
  const listenerContexts = release.listener_contexts ?? [];
  const baseUrl = getPublicSiteBaseUrl();
  const canonicalUrl = getPublicSiteUrl(`/music/${encodeURIComponent(release.slug)}`);
  const categoryWorks = projectCategories.map((category) =>
    compactObject({
      "@type": "CreativeWorkSeries",
      "@id": getPublicProjectSeriesId(baseUrl, category.slug),
      name: category.name,
      url: getPublicSiteUrl(getPublicProjectPath(category.slug))
    })
  );
  const {
    coverArtAltText,
    metaDescription,
    socialShareDescription
  } = getPublicReleaseDiscoveryMetadata(release);
  const description =
    release.seo_description?.trim() ||
    release.inspiration_context?.trim() ||
    release.public_long_description?.trim() ||
    socialShareDescription ||
    metaDescription ||
    release.public_description?.trim();

  const videoId = extractYouTubeVideoId(
    release.youtube_video_id || release.featured_video_url || release.youtube_url
  );
  const sameAs = Array.from(
    new Set(
      [
        getPublicHttpUrl(release.spotify_url),
        getPublicHttpUrl(release.apple_music_url),
        getPublicHttpUrl(release.youtube_url),
        getPublicHttpUrl(release.featured_video_url),
        videoId ? `https://www.youtube.com/watch?v=${videoId}` : ""
      ].filter(Boolean)
    )
  );
  const image = getPublicHttpUrl(release.cover_art_path);

  const contributorMap = new Map<string, {name: string; url?: string}>();
  for (const credit of release.featured_artists ?? []) {
    if (!credit.name.trim()) continue;
    contributorMap.set(credit.name.trim().toLowerCase(), {
      name: credit.name.trim(),
      url: credit.url ? getPublicHttpUrl(credit.url) || undefined : undefined
    });
  }
  const legacyCollaborators = parseCollaborators(release.collaborator_name);
  if (release.collaborator && legacyCollaborators.length > 0) {
    for (const name of legacyCollaborators) {
      const key = name.trim().toLowerCase();
      if (contributorMap.has(key)) continue;
      const linkedProfile = release.collaborator_profiles.find(
        (profile) => profile.name.trim().toLowerCase() === key
      );
      contributorMap.set(key, {
        name: name.trim(),
        url: linkedProfile
          ? getPublicSiteUrl(`/artists/${encodeURIComponent(linkedProfile.slug)}`)
          : undefined
      });
    }
  }
  const contributors = Array.from(contributorMap.values()).map((person) =>
    compactObject({
      "@type": "Person",
      name: person.name,
      url: person.url
    })
  );

  const inLanguage = deriveReleaseLanguages({
    languages: release.languages,
    lyrics_en: release.lyrics_en,
    lyrics_fr: release.lyrics_fr,
    lyrics_es: release.lyrics_es
  });

  const canonicalLyrics = release.lyrics?.trim() || "";
  const seenLyrics = new Set<string>(canonicalLyrics ? [canonicalLyrics] : []);
  const extraTranslations = [
    release.lyrics_en?.trim(),
    release.lyrics_fr?.trim(),
    release.lyrics_es?.trim()
  ].filter((text): text is string => {
    if (!text || seenLyrics.has(text)) return false;
    seenLyrics.add(text);
    return true;
  });
  const effectiveLyricsText = release.public_lyrics_enabled
    ? [canonicalLyrics, ...extraTranslations].filter(Boolean).join("\n\n")
    : "";

  const musicRecording = compactObject({
    "@type": "MusicRecording",
    "@id": `${canonicalUrl}#music-recording`,
    name: release.title,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    description,
    datePublished: release.release_date || undefined,
    image: image
      ? compactObject({
          "@type": "ImageObject",
          url: image,
          caption: coverArtAltText
        })
      : undefined,
    byArtist: compactObject({
      "@type": "MusicGroup",
      "@id": PUBLIC_MUSIC_GROUP_ID,
      name: artistName || "vvviruz",
      url: baseUrl
    }),
    contributor: contributors.length > 0 ? contributors : undefined,
    genre:
      genres.length > 0
        ? genres
        : release.is_anime_rap || release.type === "nerdcore"
          ? ["Anime Rap", "Nerdcore", "Hip-Hop/Rap"]
          : ["Hip-Hop/Rap"],
    inLanguage: inLanguage.length > 0 ? inLanguage : ["en"],
    isPartOf: categoryWorks,
    about: [
      release.anime_franchise?.trim()
        ? {"@type": "CreativeWorkSeries", name: release.anime_franchise.trim()}
        : null,
      release.character_focus?.trim()
        ? {"@type": "Person", name: release.character_focus.trim()}
        : null
    ].filter(Boolean),
    keywords: [
      release.is_anime_rap ? "anime rap" : "",
      release.anime_franchise?.trim() || "",
      release.character_focus?.trim() || "",
      release.type,
      ...categories.map((category) => category.name),
      ...moods,
      ...themes,
      ...listenerContexts
    ].filter(Boolean),
    sameAs,
    recordingOf: effectiveLyricsText
      ? compactObject({
          "@type": "MusicComposition",
          name: release.title,
          inLanguage: inLanguage.length > 0 ? inLanguage : ["en"],
          lyrics: compactObject({
            "@type": "CreativeWork",
            text: effectiveLyricsText
          })
        })
      : compactObject({
          "@type": "MusicComposition",
          name: release.title,
          inLanguage: inLanguage.length > 0 ? inLanguage : ["en"]
        })
  });

  const videoObject = videoId
    ? compactObject({
        "@type": "VideoObject",
        "@id": `${canonicalUrl}#video`,
        name: release.character_focus?.trim()
          ? `${release.title} (${release.character_focus.trim()} Anime Rap) - ${artistName || "vvviruz"}`
          : `${release.title} - ${artistName || "vvviruz"}`,
        description: description || `${release.title} official music video by ${artistName || "vvviruz"}.`,
        thumbnailUrl: [
          `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        ],
        uploadDate: release.release_date || release.created_on.slice(0, 10),
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${videoId}`
      })
    : null;

  const breadcrumbItems =
    release.is_anime_rap
      ? [
          {"@type": "ListItem", position: 1, name: "Home", item: getPublicSiteUrl("/")},
          {"@type": "ListItem", position: 2, name: "Anime Rap", item: getPublicSiteUrl("/anime-rap")},
          {"@type": "ListItem", position: 3, name: release.title, item: canonicalUrl}
        ]
      : projectCategories.length === 1
        ? [
            {"@type": "ListItem", position: 1, name: "Home", item: getPublicSiteUrl("/")},
            {"@type": "ListItem", position: 2, name: "Projects", item: getPublicSiteUrl("/projects")},
            {
              "@type": "ListItem",
              position: 3,
              name: projectCategories[0].name,
              item: getPublicSiteUrl(getPublicProjectPath(projectCategories[0].slug))
            },
            {"@type": "ListItem", position: 4, name: release.title, item: canonicalUrl}
          ]
        : [
            {"@type": "ListItem", position: 1, name: "Home", item: getPublicSiteUrl("/")},
            {"@type": "ListItem", position: 2, name: "Music", item: getPublicSiteUrl("/music")},
            {"@type": "ListItem", position: 3, name: release.title, item: canonicalUrl}
          ];

  const graph: JsonObject[] = [
    musicRecording,
    ...(videoObject ? [videoObject] : []),
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}
