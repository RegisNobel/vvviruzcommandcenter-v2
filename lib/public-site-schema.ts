import "server-only";

import type {SiteSettingsRecord} from "@/lib/types";
import {getPublicHttpUrl, getPublicSiteUrl} from "@/lib/public-site-url";
import {getSiteIconUrl} from "@/lib/site-assets";

export const PUBLIC_ARTIST_ID = `${getPublicSiteUrl("/")}#artist`;
export const PUBLIC_MUSIC_GROUP_ID = `${getPublicSiteUrl("/")}#music-group`;
export const PUBLIC_WEBSITE_ID = `${getPublicSiteUrl("/")}#website`;

const DEFAULT_SAME_AS_URLS = [
  "https://open.spotify.com/artist/0TTGhzKwNxn0U7ofYutcJG",
  "https://music.apple.com/us/artist/vvviruz",
  "https://www.youtube.com/@vvviruz",
  "https://instagram.com/vvviruz_",
  "https://x.com/vvviruz_"
];

function uniquePublicUrls(values: Array<string | null | undefined>) {
  return Array.from(
    new Set(values.map((value) => getPublicHttpUrl(value)).filter(Boolean))
  );
}

export function buildPublicSiteJsonLd(siteSettings: SiteSettingsRecord) {
  const siteUrl = getPublicSiteUrl("/");
  const description =
    siteSettings.long_bio.trim() ||
    siteSettings.short_bio.trim() ||
    "vvviruz is an independent anime rap and nerdcore artist blending English, French, and Spanish hip-hop with character-driven storytelling.";
  const sameAs = uniquePublicUrls([
    ...siteSettings.social_links
      .filter((socialLink) => !/(discord\.gg|discord\.com|\bdiscord\b)/i.test(`${socialLink.label} ${socialLink.url}`))
      .map((socialLink) => socialLink.url),
    ...DEFAULT_SAME_AS_URLS
  ]);
  const image = getPublicHttpUrl(
    getSiteIconUrl(siteSettings.site_content.about.artist_image_file)
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicGroup",
        "@id": PUBLIC_MUSIC_GROUP_ID,
        name: siteSettings.artist_name || "vvviruz",
        alternateName: ["vvviruz", "BBL [Best Bilingual Lyricist]"],
        url: siteUrl,
        description,
        image: image || undefined,
        genre: ["Anime Rap", "Nerdcore", "Trilingual Hip-Hop", "Hip-Hop/Rap"],
        inLanguage: ["en", "fr", "es"],
        sameAs
      },
      {
        "@type": "Person",
        "@id": PUBLIC_ARTIST_ID,
        name: siteSettings.artist_name || "vvviruz",
        alternateName: "vvviruz",
        url: siteUrl,
        description,
        image: image || undefined,
        jobTitle: "Anime rap & trilingual hip-hop artist",
        sameAs
      },
      {
        "@type": "WebSite",
        "@id": PUBLIC_WEBSITE_ID,
        url: siteUrl,
        name: "vvviruz | Anime Rap, Nerdcore & Trilingual Hip-Hop",
        description,
        publisher: {"@id": PUBLIC_MUSIC_GROUP_ID},
        inLanguage: ["en", "fr", "es"]
      }
    ]
  };
}
