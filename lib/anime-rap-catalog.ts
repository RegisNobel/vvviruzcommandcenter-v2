export type CatalogFranchiseSeed = {
  slug: string;
  titleMatch: string;
  isAnimeRap: boolean;
  animeFranchise: string;
  characterFocus: string;
};

export const DEFAULT_FRANCHISE_ORDER = [
  "Naruto",
  "Black Clover",
  "Jujutsu Kaisen",
  "Devil May Cry",
  "Demon Slayer",
  "My Hero Academia",
  "Wistoria: Wand and Sword",
  "Gaming & Isekai Anime",
  "Multiversus Crossovers"
] as const;

export const KNOWN_ANIME_FRANCHISES = [
  ...DEFAULT_FRANCHISE_ORDER,
  "Bleach",
  "Hunter x Hunter",
  "Solo Leveling",
  "Sakamoto Days",
  "Dragon Ball",
  "One Piece",
  "Chainsaw Man",
  "Attack on Titan"
] as const;

/**
 * Verified mapping from live https://vvviruz.com/music catalog (audited 2026-12-07).
 * 14 anime/nerdcore releases included on /anime-rap + 17 mainstream tracks excluded.
 */
export const LIVE_CATALOG_FRANCHISE_MAP: readonly CatalogFranchiseSeed[] = [
  // Anime Rap & Nerdcore (14 tracks)
  {
    slug: "pain",
    titleMatch: "pain",
    isAnimeRap: true,
    animeFranchise: "Naruto",
    characterFocus: "Nagato / Pain"
  },
  {
    slug: "no-limits-yami-rap",
    titleMatch: "no limits",
    isAnimeRap: true,
    animeFranchise: "Black Clover",
    characterFocus: "Yami Sukehiro"
  },
  {
    slug: "mahoraga",
    titleMatch: "mahoraga",
    isAnimeRap: true,
    animeFranchise: "Jujutsu Kaisen",
    characterFocus: "Mahoraga"
  },
  {
    slug: "shibuya",
    titleMatch: "shibuya",
    isAnimeRap: true,
    animeFranchise: "Jujutsu Kaisen",
    characterFocus: "Shibuya Incident"
  },
  {
    slug: "big-bads-devil-may-cry-rap",
    titleMatch: "big bads",
    isAnimeRap: true,
    animeFranchise: "Devil May Cry",
    characterFocus: "Argosax, Mundus & Sparda"
  },
  {
    slug: "mad-bunny",
    titleMatch: "mad bunny",
    isAnimeRap: true,
    animeFranchise: "Devil May Cry",
    characterFocus: "White Rabbit"
  },
  {
    slug: "stronger",
    titleMatch: "stronger",
    isAnimeRap: true,
    animeFranchise: "Demon Slayer",
    characterFocus: "Akaza"
  },
  {
    slug: "visions-c1443bce",
    titleMatch: "visions",
    isAnimeRap: true,
    animeFranchise: "My Hero Academia",
    characterFocus: "Vigilante Deku"
  },
  {
    slug: "will-wistoria-wand-and-sword-rap",
    titleMatch: "will",
    isAnimeRap: true,
    animeFranchise: "Wistoria: Wand and Sword",
    characterFocus: "Will Serfort"
  },
  {
    slug: "game-over",
    titleMatch: "game over",
    isAnimeRap: true,
    animeFranchise: "Gaming & Isekai Anime",
    characterFocus: "SAO, Shangri-La Frontier & Solo Leveling"
  },
  {
    slug: "multiversus-4-itachi-vs-aizen",
    titleMatch: "multiversus 4",
    isAnimeRap: true,
    animeFranchise: "Multiversus Crossovers",
    characterFocus: "Itachi Uchiha vs. Sosuke Aizen"
  },
  {
    slug: "multiversus-3-john-wick-vs-sakamoto",
    titleMatch: "multiversus 3",
    isAnimeRap: true,
    animeFranchise: "Multiversus Crossovers",
    characterFocus: "John Wick vs. Taro Sakamoto"
  },
  {
    slug: "multiversus-2-alucard-vs-muzan",
    titleMatch: "multiversus 2",
    isAnimeRap: true,
    animeFranchise: "Multiversus Crossovers",
    characterFocus: "Alucard vs. Muzan Kibutsuji"
  },
  {
    slug: "multiversus-meruem-vs-beru",
    titleMatch: "multiversus (meruem vs. beru)",
    isAnimeRap: true,
    animeFranchise: "Multiversus Crossovers",
    characterFocus: "Meruem vs. Beru"
  },

  // Mainstream / Non-Anime Rap (17 tracks -> excluded from /anime-rap hub)
  {slug: "switch-4-spanglish", titleMatch: "switch 4", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "switch-3-franglish", titleMatch: "switch 3", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "numerical", titleMatch: "numerical", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "beast-mode", titleMatch: "beast mode", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "tyrant-freestyle", titleMatch: "tyrant", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "lover", titleMatch: "lover", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "lover-still", titleMatch: "lover still", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "arrive", titleMatch: "arrive", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "switch-2-deja-vu", titleMatch: "switch 2", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "real", titleMatch: "real", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "jeep-freestyle", titleMatch: "jeep", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "bosss", titleMatch: "bosss", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "stay", titleMatch: "stay", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "switch", titleMatch: "switch", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "alphabetical-5bb62ae7", titleMatch: "alphabetical", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "covid-19-freestyle", titleMatch: "covid 19", isAnimeRap: false, animeFranchise: "", characterFocus: ""},
  {slug: "introduction", titleMatch: "introduction", isAnimeRap: false, animeFranchise: "", characterFocus: ""}
];

function normalizeKey(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function findCatalogFranchisePreset(release: {
  slug: string;
  title: string;
  type?: string;
}): CatalogFranchiseSeed | null {
  const cleanSlug = normalizeKey(release.slug);
  const bySlug = LIVE_CATALOG_FRANCHISE_MAP.find((item) => normalizeKey(item.slug) === cleanSlug);
  if (bySlug) return bySlug;

  const cleanTitle = normalizeKey(release.title);
  const exactTitle = LIVE_CATALOG_FRANCHISE_MAP.find((item) => normalizeKey(item.titleMatch) === cleanTitle);
  if (exactTitle) return exactTitle;

  const prefixMatch = LIVE_CATALOG_FRANCHISE_MAP.find(
    (item) =>
      item.titleMatch.length >= 5 &&
      (cleanTitle.startsWith(`${normalizeKey(item.titleMatch)} `) ||
        cleanTitle.startsWith(`${normalizeKey(item.titleMatch)}(`))
  );
  if (prefixMatch) return prefixMatch;

  if (release.type === "mainstream") {
    return {
      slug: release.slug,
      titleMatch: release.title,
      isAnimeRap: false,
      animeFranchise: "",
      characterFocus: ""
    };
  }
  return null;
}
