# vvviruz' command center

> **2026-12-23 - Managed Artist catalog & Appears On credit pickers (`ReleaseArtistCredit` & `AppearsOnArtistCredit`):** Added searchable **Linked vvviruz catalog credits** (`ReleasePicker` + role selector) and **Linked Appears On credits** pickers to `/admin/artists/[id]` backed by `listLinkableVvviruzReleasesForArtist`, `linkReleaseArtistCredit`, `unlinkReleaseArtistCredit`, `listLinkableAppearsOnForArtist`, `linkAppearsOnArtistCredit`, and `unlinkAppearsOnArtistCredit`. Linking a main-catalog collaboration immediately unlocks it in `Internal editorial release` so collaborator previews and published profiles open shared-release editorial pages (`/preview/artists/[token]/music/[slug]` and `/artists/[slug]/music/[slug]`), and linking an Appears On track renders clickable profile badges for published collaborators on `/music?view=appears-on` while keeping unpublished artist profiles hidden publicly.

> **2026-12-23 - Admin consolidation, Copy Lab retirement, lyrics fix, public UI/UX revamp, brand emblem, and Meta Ad Set song rollups:** Consolidated the `/admin` workspace into 6 workflow hubs with contextual sub-navigation tabs, a `Ctrl+K` Command Palette, an `/admin` Artist Ops Cockpit, a tabbed Release Editor, and deduplicated Public Site Settings; fixed an unbounded `analyticsEvent.findMany` query. Fixed trilingual SEO lyrics overriding `release.lyrics` and hiding `BreakingBarzExperience` inline annotations. Retired and detangled Copy Lab from UI, navigation, Ad Lab, Short Links, and Release Detail (preserving database tables non-destructively until backups rotate). Upgraded the public site with calmer surfaces, active desktop navigation including `Anime Rap`, an Inline Quick-Preview modal, instant catalog and franchise filtering, interactive `Breaking Barz` cards, `$9.99+` pay-what-you-want framing on `/vault`, the gold V-virus emblem as favicon (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`) and Artist Hub mark (`public/vvviruz-emblem.png`), X / Twitter (`https://x.com/vvviruz_`) in the footer social bar, and a redesigned footer with a Command Center quick-access card and one-click copyable email. Added Meta Ad Set song-per-ad-set rollup support (`vvviruz_evergreen_nerdcore` campaign -> song ad sets + `hybrid` visual naming) across Retention Lab, Ad Lab, and the local Retention Lab validator.

> **2026-12-07 - Anime Rap Hub Console Manager & Live Catalog Franchise Mapping:** Added `/admin/anime-rap` (backed by `/api/admin/anime-rap` and `site_content.anime_rap`) so `/anime-rap` hero copy, SEO title/description (with live 160-character counter), franchise section display order, and per-release `is_anime_rap`, `anime_franchise`, and `character_focus` assignments can all be managed in one Command Center view. Added `lib/anime-rap-catalog.ts` with verified franchise mappings for all 31 live `vvviruz.com/music` releases (14 anime/nerdcore tracks across 9 franchise groups + 17 mainstream exclusions), a 1-click Auto-Fill button in the console, and an idempotent CLI backfill script (`scripts/backfill-anime-rap-franchises.ts`).

> **2026-12-07 - Full-stack Anime Rap SEO architecture:** Extended both SQLite and Postgres Prisma `Release` schemas and Command Center create/edit forms with an `SEO & Lyrics` panel (`slug` auto-generator, `anime_franchise`, `character_focus`, `seo_title`, `seo_description` with live 160-char counter, `youtube_video_id`, trilingual `lyrics_en`/`lyrics_fr`/`lyrics_es`, `lore_breakdown`, `featured_artists`, `is_anime_rap`). Added homepage `MusicGroup` JSON-LD and anime rap metadata, updated `/sitemap.xml` with `/anime-rap` and `<lastmod>` timestamps, upgraded `/music/[slug]` with crawlable DOM-mounted trilingual lyric tabs, YouTube `VideoObject` + `MusicRecording` JSON-LD, lore breakdowns, and same-franchise related tracks, and launched the `/anime-rap` franchise-grouped pillar hub with `ItemList` JSON-LD.

> **2026-12-07 - Brand UI/UX refresh & trimmed Retention Lab decision cockpit:** Unified public and admin visual tokens onto the obsidian black (`#07080a`), crisp white (`#f5f3ee`), and yellow gold (`#f2c85b`) palette with `Space Grotesk` + `IBM Plex Mono` typography, reorganized the Command Center sidebar into compact `Retention & Ads` and `Promo Tools` sections, and added a Quick Vibe Discovery rail plus a featured `Breaking Barz` spotlight on the public homepage. Streamlined `/admin/retention-lab` with a 1-row command header, 4-KPI operator strip (monthly listeners, 7-day WoW daily listeners, 30-day Ad Lab spend vs. `$300` cap, top song signal), unified Push vs. Save Song Scorecard combining Spotify snapshots with Meta Ad Lab spend, a 6-column Release comparison table, collapsed detailed breakdown and diagnostics drawers, and improved secondary title auto-matching for diacritics, Roman numerals, and anime-rap suffixes.

> **2026-08-13 - Backup provenance fidelity:** Database snapshot restores now preserve Analytics, mapping, Meta, and campaign administrator provenance whenever the referenced administrator exists. Incomplete historical snapshots remain restorable through explicit sanitized missing-actor warnings, self-referential links still use ordered two-pass restoration, and the protected disposable verifier restores snapshot administrators before enforcing the unchanged frozen Game Over fingerprints.

> **2026-08-10 - Real Meta DAILY contract validation:** The first genuine four-view bundle confirmed daily rows, stable account/campaign/ad-set/ad IDs, header-encoded USD, immutable correction/withdrawal supersession, safe preview expiration, and production-shaped performance. It also exposed incompatible view date ranges, a critical duplicate-spend disagreement, and missing timezone/source-as-of metadata, so campaign eligibility and production deployment remain blocked pending one reconciled same-session export plus reviewed timezone provenance. Aggregate fallback UI now says `Latest observed snapshot spend`, exposes period/as-of context, and preserves superseded campaign evidence visibly.

> **2026-07-29 - Shared-release artist editorial routing:** Managed artist profiles can now open a linked vvviruz-catalog collaboration inside the artist-specific editorial layout while continuing to reuse the canonical release, lyrics, credits, streaming links, and annotations. Private previews may display stored lyrics for collaborator review before public lyric permission is confirmed; published pages retain the existing rights-confirmation gate. Editorial previews use an origin-only referrer so YouTube embeds receive the required site identity without exposing private preview tokens.

> **2026-07-29 - Managed artist approval and intake hardening:** Kept published artist snapshots live while newer drafts move through review, isolated published slugs from draft edits, added expiring/superseding/revocable preview links, made off-platform approval language explicit, and added confirmation plus audit details around approval and publishing. Artist intake now supports reviewed/converted/archived lifecycle states, reopen and invitation rotation, notification-failure visibility, cover-art permissions, cleanup of abandoned uploads, and reviewed import into unpublished artist/release/annotation drafts. Vercel builds no longer mutate the production schema automatically; schema deployment is a separate explicit pre-deploy step.

> **2026-07-28 - README current-state alignment:** Reconciled the current-state overview with the live product. The README now reflects the dual local/production architecture, complete public route surface, current Appears On lifecycle, playlists and link hubs, Fan Content, Vault, commissions, operational health, backups, and the corrected local-development sequence.

> **2026-07-28 - Appears On lifecycle and readiness:** Appears On remains Spotify/Odesli-first while adding server-side publish readiness validation, optional manual release dates, chronological context, archive/restore controls, and snapshot backup coverage. Archived appearances restore as Drafts and stay out of the public music library; permanent deletion remains available only for mistakes.

> **2026-07-28 - Vault item lifecycle controls:** Fan Content now supports in-place Vault item editing, non-destructive archiving, Draft restoration, safe republishing, and display-order management while preserving first-publish history. Archived bundles remain in the database and backups but leave the public Vault; permanent deletion is reserved for mistakes and requires confirmation. Appears On admin actions now also enforce authenticated admin sessions server-side.

> **2026-07-27 - Public discovery readiness:** Standardized the canonical public origin on `https://vvviruz.com`, redirected the stable Vercel alias, removed campaign/link-hub duplicates from the sitemap, and marked campaign-focused copies as `noindex, follow` with release canonicals. Added site-wide Person/WebSite identity schema, expanded `llms.txt` with the published catalog, added optional IndexNow submission, made Breaking Barz summaries crawlable in initial HTML, and introduced optional release languages, genres, moods, inspiration, themes, and listener-context fields that feed both public track profiles and `MusicRecording` JSON-LD. Discovery metadata now rejects HTML on save and safely cleans malformed legacy values at render time.

> **2026-07-25 - Persistent Public Site section rail:** Public Site Management now keeps its complete section navigation in a fixed, viewport-bounded rail across every settings panel, including Link Hubs, Playlists, Project Content, and Appears On. Mobile and narrower laptop layouts retain a sticky wrapped navigation above the editor, preserving every anchor while making long editing sessions faster.

> **2026-07-25 - Operator Queue public release export:** Added an admin-only CSV export to the Releases Operator Queue. The download includes every publicly visible release with its title, UPC, and ISRC, retaining blank code cells so catalog metadata gaps remain visible.

> **2026-07-25 - Public Site Management field cleanup:** Corrected the section navigation so Project Content, Link Hubs, Playlists, and Appears On open their actual management surfaces in page order. Retired redundant public/editor fields for the Music eyebrow, About statement heading, Insider Access headline/subtext/brand line, community subheadline/CTA heading, and Commissions page title while preserving their stored settings for backup compatibility.

> **2026-07-25 - Attribution decision-surface cleanup:** Reorganized Attribution around one release-level funnel verdict, five essential KPIs, explicit Meta/first-party/lifetime measurement windows, stricter campaign-plus-content UTM match coverage, and a compact `/links` versus playlist experience split. Daily trends and the Meta match matrix are collapsed by default, Short Links is now a lifecycle summary instead of a second management table, and global raw `/links` diagnostics are queried only when explicitly loaded. Ad Lab remains the owner of creative diagnosis and Release Detail remains the owner of campaign strategy.

> **2026-07-25 - Playlist campaign convention:** Promo Home now documents separate naming and UTM conventions for single-release `/links` ads and playlist `/listen/[playlist]/[release]` ads. Both preserve the parser-safe creative name and `Ad Name = utm_content`; playlist campaigns add the playlist slug to `utm_campaign` so Attribution can distinguish landing experiences without fragmenting Ad Lab creative analysis.

> **2026-07-25 - Searchable release selection:** Replaced long single-release dropdowns across Ad Lab, Attribution, Copy Lab, Short Links, playlists, Fan Content, Link Hubs, and Early Access settings with one dependency-free searchable picker. Operators can search by title, collaborator, slug, UPC, ISRC, date, type, or status; recent selections are promoted locally for faster repeat work while existing release IDs, server actions, routes, and persistence behavior remain unchanged.

> **2026-07-24 - On Repeat navigation:** Renamed the public `/links` navigation label from the recency-dependent `New Release` wording to `On Repeat`. Existing `/links` routing, manually selected release behavior, desktop/mobile navigation, attribution, and campaign analytics remain unchanged; saved legacy built-in labels normalize automatically while custom labels remain supported.

> **2026-07-24 - Spotlight-only homepage cleanup:** Retired the competing Featured homepage workflow from active public and admin surfaces. The homepage now always resolves the explicit Spotlight release, then published Beast Mode, then the branded Lock-In Protocol fallback; Public Site Settings exposes one Spotlight control, Release Detail no longer offers a Featured toggle, stale legacy Featured/rotation values remain accepted for backup compatibility, and long Best Control Ad identifiers now wrap without clipping.

> **2026-07-24 - Delivery-starved test memory guardrail:** Release-level component diagnosis now uses the same effective Meta batch policy as its KPI totals instead of summing overlapping historical snapshots. Historical reports are consulted only as non-additive test memory, allowing the system to distinguish an untested component from variants that were launched but starved by Meta delivery. Previously launched low-delivery song sections or visuals are now labeled inconclusive and are not automatically recycled as iteration candidates.

> **2026-07-22 - Public homepage and release hierarchy polish:** Promoted the configured Lock-In Spotlight into the primary homepage hero with the previous featured-release hero retained as a safe fallback, prevented the hero release from repeating in Pick A Poison, stabilized compact streaming controls into a single-row grid, removed the generic public release fallback CTA, and aligned the lyrics experience with the public console language through an uppercase title, console-style section dividers, integrated Breaking Barz status, and squared annotation markers.

> **2026-07-22 - Lock-In Spotlight:** Replaced the homepage multi-release Lock-In Rotation with a single campaign-style takeover driven by a dedicated JSON-backed release selection and constrained copy fields. Public resolution safely falls back through the untouched legacy rotation and then published Beast Mode, the exact public component is reused in the admin preview, and spotlight CTA clicks now use a dedicated first-party analytics event.

> **2026-07-19 - Lock-In Rotation:** The homepage high-energy spotlight now supports an ordered collection of up to six published releases instead of one hard-coded feature. Public Site Settings can edit the collection heading and description, search/add/reorder releases, and safely preserves the legacy Beast Mode fallback. Public readiness warnings now identify the exact missing About positioning field instead of showing a generic warning.

> **2026-07-19 - Breaking Barz workflow + Latest Intel presentation:** Breaking Barz summaries now support 300 characters and use a simpler private Save / explicit Publish workflow without a separate operator-facing ready step. The homepage Latest Intel return loop now presents updates as a distinct editorial signal wire with a lead story, dated secondary headlines, and preserved first-party impression/click tracking.

> **2026-07-16 - Operator reliability and campaign setup:** Added reconciled operational health checks for backups, durable assets, public release essentials, streaming URL validity, email failures, stalled sends, and scheduled backup failures. The Releases page now opens with a compact Operator Queue for the next release, blocker, active campaign, latest decision, backup health, and highest-priority current issue. Short Links now includes an editable campaign naming and UTM generator that preserves the existing Meta CSV and Attribution contract (`Ad Name = utm_content`, release slug = `utm_campaign`). Resolved health issues are deleted instead of retained as a second analytics history.

> **2026-07-12 - Public-site music-first architecture:** The homepage now leads with one deterministic featured release, supporting featured music, DB-backed project/series cards, a compact Built for Motion feature, Pick A Poison discovery, and a music-focused Insider Access CTA. Homepage actions use minimal first-party analytics events, mobile navigation prioritizes Music and the current release, the About page now leads with artist/music context, and the retired Brand Pillars carousel/editor surface has been removed while its stored settings remain backward-compatible.

> **2026-07-13 - Public project discovery:** Approved `ReleaseCategory` records now power `/projects` and `/projects/[slug]` hubs, homepage and release-page internal links, canonical handling for legacy category filters, structured project entities, sitemap coverage, and first-party project exploration events. Project descriptions remain database-managed, and Off the Grid is prepared as a future category without exposing an empty public hub.

> **2026-07-13 - Public Site Settings Phase 3:** `/admin/site` now manages the ordered homepage hero/supporting releases, approved public-project order and eligibility diagnostics, Built for Motion source, and homepage Exclusives CTA copy. Existing categories remain the source of truth for project names, descriptions, and release assignments; technical SEO, eligibility thresholds, analytics events, and structured-data policy remain code-controlled.

`vvviruz' command center` is a single-owner creative operating system for managing music releases, collaborations, promotional copy, direct-to-fan products, audience growth, campaign analytics, and the public vvviruz artist website from one Prisma-backed source of truth.

It is intentionally an internal product rather than a SaaS platform. The app prioritizes fast iteration, clean operator UX, production-minded admin security, and a public music experience without introducing multi-user complexity.

## Project Summary

This project combines a public-facing artist website, release operations, audience and email tools, direct-to-fan content, campaign analytics, and copywriting workflows in one Next.js app with a secure admin boundary under `/admin`.

The architecture supports two deliberate operating modes:

- local development with SQLite and filesystem-backed assets under `storage/`
- production deployment with Postgres, Vercel Blob, Resend, encrypted backups, and optional Google Drive redundancy

The system is used to:

- plan, publish, and operate releases and public projects
- manage collaborations, playlists, campaign link hubs, Breaking Barz annotations, Latest Intel, Vault items, and commission requests
- connect promotional copy and Meta performance data directly to releases
- capture and contact an owned audience with consent-aware delivery and unsubscribe handling
- monitor catalog readiness, durable assets, email delivery, and backup health from the admin workspace

## Why This Project Is Interesting

- It is a full-stack internal product, not a static portfolio shell.
- It includes a real admin/auth boundary with server-enforced sessions and TOTP-based 2FA.
- It joins product thinking, music operations, direct-to-fan commerce preparation, audience capture, attribution, and operational health in one system.
- It supports a fast local workflow and a cloud-backed production deployment without splitting the product into separate codebases.
- It is designed around one artist's end-to-end workflow instead of solving one isolated UI problem.

## Core Modules

### Admin Command Center

Protected admin workspace under `/admin` with a dark command-center UI and shared navigation across tools.

### Public Website

Public-facing artist hub with these routes:

- `/`
- `/music`
- `/music/[slug]`
- `/projects`
- `/projects/[slug]`
- `/about`
- `/links`
- `/listen/[playlistSlug]`
- `/listen/[playlistSlug]/[releaseSlug]`
- `/exclusives`
- `/vault`
- `/commissions`
- `/unsubscribe`

The public site reads only published release/site-settings data and does not expose admin-only workflow state.

### Releases

Release planning and execution workspace with:

- release metadata
- ordered stage progression
- tasks
- cover art references
- streaming links
- manual public categories/projects for music-library filtering
- linked copy entries

### Appears On

Collaboration and feature tracking with:

- admin paste-and-resolve workflow from a Spotify URL via the Odesli API
- auto-filled title, artists, and cover art with manual platform URL overrides
- optional manual release dates and chronological public context
- server-enforced publish-readiness validation
- Draft, Published, and Archived lifecycle behavior with non-destructive restore
- permanent deletion reserved for mistaken records
- public toggle pill on `/music` to switch between Releases and Appears On views
- pinning and search

### Playlists and Link Hubs

Campaign-focused landing experiences with:

- public playlist hubs under `/listen/[playlistSlug]`
- release-specific playlist routes under `/listen/[playlistSlug]/[releaseSlug]`
- platform-specific follow and streaming targets
- playlist membership ordering, active-state controls, and Spotify playlist-context link generation
- UTM-aware first-party analytics for playlist and release entry paths
- configurable root-level release link hubs for campaign traffic

### Fan Content and Direct-to-Fan

Content and offer management with:

- Breaking Barz lyric annotations with public summaries, source links, and resilient lyric anchors
- Latest Intel updates rendered through the shared public return rail
- Vault item Draft, Published, and Archived lifecycles with external checkout URLs
- public `/vault` availability controlled from Public Site settings
- dedicated Vault waitlist attribution kept separate from the general Exclusives offer

### Commissions

Quote-based service requests with:

- public `/commissions` discovery and request intake
- independent controls for page visibility and request availability
- protected admin review, quoting, status tracking, payment links, and delivery links

### Audience

Email capture and outreach workspace with:

- public early-access landing page with Instant Unlock, Email Only, or Notify Me delivery modes
- private external URL support for unlisted YouTube, SoundCloud, BandLab, or Dropbox links
- transactional email delivery via Resend with compliant unsubscribe URLs
- subscriber CRUD and CSV export
- exclusive offer settings
- draft, test, and full campaign sends
- per-recipient delivery logs
- unsubscribe handling

### Copy Lab

A library of reusable message/copy pairs containing:

- simple CRUD
- hook types: Discovery Shock, Identity Callout, Proof of Skill (rebranded to Copy Angle)
- Hook Text (rebranded from Hook) and Caption management
- Optional release linking and creative notes for campaign concept description
- Collapsed "Legacy / Optional Metadata" (Content Type and Song Section) for backward compatibility

### Attribution

Performance workspace with:

- Attribution Dashboard that combines Meta CSV performance, `/links` page views, streaming outbound clicks, funnel rates, winners, risks, and next-move guidance by selected release
- `/links` page views and outbound click tracking
- country, source, link, and UTM breakdowns
- CSV-first Meta Ad Lab under `/admin/ad-lab`
- ad import batches, campaign dashboards, Copy Lab linking, and strategy breakdowns
- smart batch selection: Release-to-Date priority, non-overlapping combination, and snapshot fallback
- release-level Best/Worst Ad and Best/Worst Hook identification by CPR
- semi-automated Campaign Learning draft generation from current Ad Lab Performance data
- manual campaign learnings for release readouts

## Feature Highlights

### Secure Admin Boundary

- `/admin` route namespace
- username/password login
- TOTP-based 2FA
- server-side sessions
- httpOnly cookies
- middleware and server-side protection for admin routes and private APIs

### Release Management

- release detail editing
- UPC and ISRC tracking
- collaborator tracking
- release date and concept management
- ordered stage progression with cover art as a required gate before beat completion
- computed snapshot, next action, and blockers
- linked copy section

### Appears On Management

- Spotify URL paste-and-resolve via the Odesli (Songlink) API
- auto-populated metadata: title, artists, and cover art URL
- manual override fields for Apple Music, YouTube Music, and YouTube URLs
- optional release dates with chronological public presentation
- server-enforced publish-readiness checks
- archive and Draft restore behavior, with permanent deletion reserved for mistakes
- centralized management under the Public Site admin page

### Copy Workflow

- hook and caption pairing
- release-linked or standalone entries
- reusable copy type system for content ideation

### Audience and Email

- public `/exclusives` email-gate capture flow redirecting immediately to an unlisted YouTube playlist
- normalized and validated YouTube playlist URL format support
- transactional email delivery via `sendCampaignEmail` sending the unlisted playlist link to subscribers
- strict admin validation preventing blank email subject/body when email delivery is enabled
- duplicate-safe subscriber upserts with optional subscriber names
- token-based gated download compatibility route for historical track files
- Discord/community CTA settings for the exclusives page
- protected `/admin/audience` management
- consent-aware campaign sends
- unsubscribe suppression and email footers

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- SQLite for local development
- Postgres for Vercel production
- Prisma
- local filesystem storage for media assets in local mode
- Vercel Blob for durable production media assets
- Resend for transactional and campaign email delivery
- encrypted Vercel Blob snapshots with optional Google Drive backup redundancy
- Vercel Cron for scheduled backup execution

## Persistence Model

Structured app data lives behind Prisma. Local development can use SQLite, while Vercel deployment uses the Postgres schema at `prisma/schema.postgres.prisma`.

Database-backed data:

- releases
- public release metadata and slugs
- release tasks
- release streaming links
- release categories and category assignments
- appears-on collaboration entries
- site settings for the public website
- subscribers
- email campaigns
- email send logs
- copy lab entries
- Meta ad import batches, creative report rows, Copy Lab ad links, and campaign learnings
- admin user metadata
- admin sessions
- analytics events and backup run records
- playlists and playlist-release campaign memberships
- link hubs and short links
- Breaking Barz annotations and sources
- Latest Intel updates and Vault items
- commission requests
- operational health issues

Asset-backed data:

- cover art files
- public site icons
- exclusive-track audio and art files
- other local binary assets under `storage/` in local mode
- Vercel Blob objects when `ASSET_STORAGE_DRIVER=vercel-blob`

Legacy JSON files under `storage/releases`, `storage/copies`, and `storage/auth` are now treated as import/back-up source material rather than the primary source of truth. Legacy Video Lab database tables may remain in snapshots for recovery until a future cleanup migration, but no active UI or routes depend on them.

## Architecture Notes

- Local mode uses `storage/` for the SQLite database, media assets, and legacy import material.
- Production mode uses Postgres for structured data and Vercel Blob for durable media and encrypted backup snapshots.
- Prisma provides the relational data layer with separate SQLite and Postgres schemas.
- Thin repository modules under `lib/repositories/*` keep persistence logic out of route components.
- Resend handles transactional and campaign email delivery when configured.
- A Vercel Cron endpoint runs scheduled backups; there is no general-purpose background worker layer.
- Optional Google Drive redundancy can mirror encrypted database backups.
- The system does not depend on Stripe, an external auth SaaS, or multi-user tenancy.
- Public routes include `/`, `/music`, `/music/[slug]`, `/projects`, `/projects/[slug]`, `/about`, `/links`, playlist campaign routes under `/listen`, `/exclusives`, `/vault`, `/commissions`, and `/unsubscribe`.
- Public `/music` supports Releases and Appears On views.
- The private command center lives under `/admin`.

## Local Development

1. Install dependencies

```bash
npm install
```

2. Create local env vars in `.env.local`

```bash
DATABASE_URL=file:../storage/vvviruz-command-center.db
NEXT_PUBLIC_SITE_URL=http://localhost:3000
AUTH_SECRET=your-generated-secret
ADMIN_USERNAME=owner
ADMIN_PASSWORD_HASH=your-generated-password-hash
ADMIN_TOTP_ISSUER=vvviruz Command Center
ADMIN_SESSION_TTL_HOURS=12
ADMIN_PREAUTH_TTL_MINUTES=10
EMAIL_PROVIDER=resend
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM=vvviruz <updates@example.com>
ADMIN_TEST_EMAIL=you@example.com
PUBLIC_SITE_URL=http://localhost:3000
EMAIL_POSTAL_ADDRESS=Optional mailing footer line
META_CAPI_ACCESS_TOKEN=your-meta-conversions-api-token
META_DATASET_ID=your-meta-dataset-or-pixel-id
META_GRAPH_API_VERSION=v22.0
META_TEST_EVENT_CODE=optional-test-events-code
```

3. Generate the Prisma client and apply the tracked schema

```bash
npm run db:generate
npm run db:migrate:deploy
```

4. If you are migrating an existing local JSON workspace, import it once

```bash
npm run db:import
```

5. Start the app

```bash
npm run dev
```

6. Open:

- [http://localhost:3000](http://localhost:3000)
- [http://localhost:3000/music](http://localhost:3000/music)
- [http://localhost:3000/projects](http://localhost:3000/projects)
- [http://localhost:3000/exclusives](http://localhost:3000/exclusives)
- [http://localhost:3000/vault](http://localhost:3000/vault)
- [http://localhost:3000/commissions](http://localhost:3000/commissions)
- [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## Vercel Deployment Prep

The source is prepared for Vercel's Next.js build flow with `vercel.json`, `.vercelignore`, a Postgres Prisma schema, and a durable object-storage adapter.

Vercel deployment path:

1. Provision Postgres through Vercel Marketplace/Neon or another Postgres host.
2. Set `DATABASE_URL` to the Postgres connection string. If `DATABASE_URL` is not set, the Prisma helper script will automatically fall back to `POSTGRES_PRISMA_URL` or `POSTGRES_URL`.
3. Provision Vercel Blob and set `ASSET_STORAGE_DRIVER=vercel-blob` plus `BLOB_READ_WRITE_TOKEN`.
4. Export the current local SQLite data with `npm run db:export:snapshot`.
5. Apply the Postgres schema explicitly with `npm run db:deploy:postgres` while `DATABASE_URL` points at a non-pooling Postgres connection when available. Review Prisma's output before accepting any destructive change.
6. Import the snapshot with `npm run db:import:snapshot`.
7. Upload local media assets with `npm run assets:upload:blob`.
8. Deploy with the Vercel build command in `vercel.json`, which runs `npm run build:vercel`. The build generates Prisma from `prisma/schema.postgres.prisma` and runs `next build`; it does not mutate the database.

Required Vercel environment variables match `.env.example`:

- `DATABASE_URL` (auto-detected from `POSTGRES_PRISMA_URL` or `POSTGRES_URL` if not set)
- `POSTGRES_URL_NON_POOLING` or equivalent direct/non-pooling URL for trusted schema/data operations (auto-mapped to `DIRECT_URL` by the Prisma helper)
- `NEXT_PUBLIC_SITE_URL`
- `PUBLIC_SITE_URL`
- `INDEXNOW_KEY` (optional; enables Bing/IndexNow submission when published releases are saved)
- `ASSET_STORAGE_DRIVER`
- `BLOB_READ_WRITE_TOKEN`
- `BLOB_PREFIX`
- `AUTH_SECRET`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD_HASH`
- `ADMIN_TOTP_ISSUER`
- `ADMIN_SESSION_TTL_HOURS`
- `ADMIN_PREAUTH_TTL_MINUTES`
- `EMAIL_PROVIDER`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `ADMIN_TEST_EMAIL`
- `EMAIL_POSTAL_ADDRESS`
- `META_CAPI_ACCESS_TOKEN`
- `META_DATASET_ID` (optional when the public-site Pixel ID is already configured in Site Settings)
- `META_GRAPH_API_VERSION` (optional, defaults to `v22.0`)
- `META_TEST_EVENT_CODE` (optional, only while testing in Meta Events Manager)
- `CRON_SECRET`
- `BACKUP_ENCRYPTION_SECRET`
- `GOOGLE_DRIVE_BACKUP_ENABLED`
- `GOOGLE_DRIVE_AUTH_MODE`
- `GOOGLE_DRIVE_OAUTH_CLIENT_ID`
- `GOOGLE_DRIVE_OAUTH_CLIENT_SECRET`
- `GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN`
- `GOOGLE_DRIVE_OAUTH_REDIRECT_URI`
- `GOOGLE_DRIVE_OAUTH_SCOPE`
- `GOOGLE_DRIVE_CLIENT_EMAIL`
- `GOOGLE_DRIVE_PRIVATE_KEY`
- `GOOGLE_DRIVE_BACKUP_FOLDER_ID`

Local development still defaults to SQLite and local disk storage. Vercel should use Postgres and Vercel Blob so public-site changes, admin edits, uploads, and analytics persist across deployments.

### Search discovery setup

After a production deployment:

1. Confirm `PUBLIC_SITE_URL` and `NEXT_PUBLIC_SITE_URL` are both `https://vvviruz.com`.
2. Add a sensitive production `INDEXNOW_KEY` containing 8-128 letters, numbers, or hyphens.
3. Verify `https://vvviruz.com/indexnow-key.txt` returns that key and `https://vvviruz.com/sitemap.xml` uses the custom domain.
4. Verify the `vvviruz.com` domain property in Google Search Console, submit `https://vvviruz.com/sitemap.xml`, and request indexing for the homepage, `/music`, `/projects`, and priority release/project pages.
5. Import the verified Google property into Bing Webmaster Tools (or verify it separately) and submit the same sitemap.
6. Complete factual Track Context fields in Release Detail before publishing: languages, genres, mood/energy, inspiration, themes, and listener contexts.

### Automated Backups

Production backups run through the protected `/api/cron/backups` endpoint and the daily Vercel Cron entry in `vercel.json`. The current schedule is `0 9 * * *`, which runs once per day at 09:00 UTC. During Eastern daylight time, that is 5:00 AM America/New_York.

Backup artifacts:

- Database snapshot: compressed JSON export of structured Prisma data.
- Asset manifest: compressed JSON inventory of local assets or Vercel Blob objects.
- Backup history: `BackupRun` records store status, destination, checksums, artifact size, counts, and errors.
- Backup encryption: artifacts are gzip-compressed first, then encrypted with `BACKUP_ENCRYPTION_SECRET` before leaving the server.

Independent backup destinations and retention:

- New encrypted snapshots use the private `database-backups/` namespace. Historical public `BLOB_PREFIX/backups/...` objects are not automatically deleted.
- Blob and Google Drive uploads run independently. A Blob outage cannot skip Drive. Drive uploads are downloaded again and checked against the encrypted size and SHA-256 before being recorded as successful. A partial success retains its recovery metadata, shows a warning in Backups/operational health, and returns an unhealthy cron result.
- Blob backup storage has a fixed 200 MiB budget. Inventory failure or insufficient space blocks a new Blob upload while still attempting Drive. This budget is for backups, not a guarantee against unrelated media growth across the team.
- `BACKUP_VERIFIED_RETENTION_ENABLED=1` enables daily cleanup after the initial real offsite restore rehearsal. Keep seven days and at least two newest Blob copies per artifact type; prune at most four older copies per run. Each deletion requires a fresh Drive download, exact size/SHA-256 match, authenticated decryption, gzip/JSON parsing, and matching recorded table counts. Missing or invalid copies remain untouched. Drive copies are retained. Historical public backup cleanup requires a separate verified inventory.
- Scheduled and manual backup execution allow up to 300 seconds on Vercel Fluid Compute for verified uploads and bounded cleanup.
- Operator-only initial repair: a production build with `RUN_BACKUP_STORAGE_REPAIR=1` first retrieves a recorded Drive snapshot, verifies its encrypted bytes/decryption, restores it into a newly allocated temporary SQLite database, and checks every recorded table count. Only then does it inspect old public/private Blob backups and remove individually reverified Drive duplicates, retaining the newest two per type and the seven-day window. The build restores the Postgres client before building the app, never restores into production, suppresses snapshot contents/credentials, and removes its temporary restore files. Ordinary builds skip this operation.
- After the repair, a one-off production build with `RUN_BACKUP_DESTINATION_CHECK=1` creates fresh database/manifest backups through the same runner as the daily job and requires verified Drive copies. Blob degradation is reported separately. Leave both one-off build flags unset on routine releases.
- Daily cleanup prioritizes newly expired copies so retained historical verification failures cannot block the cleanup of newer backups.

Optional offsite destination:

- Google Drive uploads are enabled only when `GOOGLE_DRIVE_BACKUP_ENABLED=1`.
- Preferred production mode is personal-user OAuth: set `GOOGLE_DRIVE_AUTH_MODE=oauth`, `GOOGLE_DRIVE_OAUTH_CLIENT_ID`, `GOOGLE_DRIVE_OAUTH_CLIENT_SECRET`, and `GOOGLE_DRIVE_OAUTH_REFRESH_TOKEN`.
- `GOOGLE_DRIVE_BACKUP_FOLDER_ID` can point at the personal Drive `command center` folder. If omitted, Google stores backup artifacts in the authorized account's Drive root.
- Run `npm run setup:drive-oauth` locally after creating a Google OAuth client with `http://127.0.0.1:53682/oauth2callback` as an authorized redirect URI. The helper opens a local callback server and prints the refresh token for Vercel.
- Service-account mode is still available with `GOOGLE_DRIVE_AUTH_MODE=service_account`, `GOOGLE_DRIVE_CLIENT_EMAIL`, and `GOOGLE_DRIVE_PRIVATE_KEY`, but normal My Drive uploads fail because service accounts do not have personal Drive storage quota. Use that mode only with a Google Workspace Shared Drive or delegated setup.

- Supabase/Postgres provider backups remain the first line of defense for database restore.
- App-level snapshots provide portable logical exports and an extra recovery path.
- Vercel Blob remains the primary durable media store; the asset manifest gives us a restore/audit inventory. Full binary asset mirroring to Drive should be added later only if storage size and cron duration stay manageable.

### Production Readiness Checklist

Before deploying:

- [ ] All environment variables set in Vercel
- [ ] `DATABASE_URL` points to Postgres, not SQLite
- [ ] `ASSET_STORAGE_DRIVER` is set to `vercel-blob`
- [ ] Prisma schema pushed to the production database
- [ ] Admin credentials securely generated
- [ ] MFA enabled on all services
- [ ] Email provider configured and tested
- [ ] Public URLs verified
- [ ] Backup strategy confirmed, including `CRON_SECRET`, `BACKUP_ENCRYPTION_SECRET`, and provider backup retention

### Restoring Production Data to Local

Choose the restore path for your environment. The local Drive sync command prepares a snapshot file for a separate import.

### Option 1: One-Click Restore (UI)
The easiest way to restore data is through the **Admin Command Center**:
1. Log in to `/admin/backups`.
2. Click the **"Restore from Backup"** button.
3. Select a snapshot from the dropdown list (fetched from Google Drive).
4. Confirm the restore. The app will download, decrypt, and import the data in-memory.
   - *Note: Admin credentials are never overwritten.*

### Option 2: Download a Google Drive Snapshot to Local

With the Drive OAuth settings and `BACKUP_ENCRYPTION_SECRET` configured, run:

```bash
npm run db:sync:drive
```

The command reads shell settings first, then `.env.local` and `.env`. It looks for the newest encrypted database snapshot in `GOOGLE_DRIVE_BACKUP_FOLDER_ID` or in My Drive root when that setting is omitted. It checks the encrypted size and any checksum returned by Drive, authenticates and decrypts the file, and validates the snapshot before replacing `storage/production-data-snapshot.json`. Retrieval or validation failure preserves the existing file.

If you have a previously recorded Drive file ID, encrypted byte size, and SHA-256 from a backup run, you can verify that specific copy independently of the Drive list:

```bash
npm run db:sync:drive -- --file-id DRIVE_FILE_ID --size ENCRYPTED_BYTES --sha256 RECORDED_SHA256
```

Once you have reviewed the snapshot and confirmed the intended local database, run `npm run db:import:snapshot` to import it.

### Option 3: Manual Restore from a Local File
If you cannot access the UI or need to restore from a specific local file:

#### 1. Download Backup Artifacts
Go to your **Google Drive** backup folder and download the encrypted artifacts:
- `vcc-db-snapshot-[timestamp].json.gz.enc`
- `vcc-asset-manifest-[timestamp].json.gz.enc`

Place these files in your local `storage/` directory.

#### 2. Decrypt the Artifacts
```bash
# Decrypt Database Snapshot
npm run db:decrypt:backup -- storage/vcc-db-snapshot-[...].json.gz.enc

# Decrypt Asset Manifest
npm run db:decrypt:backup -- storage/vcc-asset-manifest-[...].json.gz.enc
```

#### 3. Import Database
```bash
npm run db:import:snapshot
```

#### 4. Sync Assets
Download missing binary files from production URLs to local storage:
```bash
npm run db:sync:assets
```

## Useful Commands

```bash
npm install
npm run db:generate
npm run db:migrate:dev -- --name your_change_name
npm run db:migrate:deploy
npm run db:generate:postgres
npm run db:push:postgres
npm run db:export:snapshot
npm run db:import:snapshot
npm run db:decrypt:backup
npm run db:sync:assets
npm run db:sync:prod
npm run db:sync:drive
npm run assets:upload:blob
npm run setup:drive-oauth
npm run db:import
npm run dev
npm run build
npm run lint
npm run typecheck
npm run sync:releases
npm run normalize:releases
```

- The SQLite database file under `storage/` is intentionally excluded from source control.
- The GitHub version is source-focused and safe to review publicly.
- The app itself is designed as a private owner-operated command center, not a public SaaS product.

## Recent Updates

### 2026-12-03 — Repo-native Codex team

The [Command Center agent team guide](docs/agent-team/README.md#start-here-first) provides repo roles, read-only audit and implementation runbooks, and separate-session handoffs. The [root AGENTS.md](AGENTS.md) records architecture, ownership, local checks, and the definition of done.

### 2026-12-03 — Google Drive snapshot recovery

The local Drive sync command and admin restore picker share the backup writer's naming rule and support backups saved to My Drive root. Local sync loads Drive settings independently of Prisma, verifies the download, and replaces its output only after validating a database snapshot. A recorded file ID, size, and SHA-256 can verify a specific backup. Run `npm run test:sync-from-drive-backup` to exercise this workflow with mocked Drive responses and a disposable snapshot file.

### 2026-10-12 — Cover recovery and bounded backup storage

Multiversus and Switch artwork now ships as public website files, resolved from their exact existing asset URLs so Blob outages do not break those covers. Replacement uploads continue to use their new URLs. Backup uploads now attempt Blob and Google Drive independently, verify uploaded Drive bytes, enforce a 200 MiB Blob backup ceiling, expose degraded redundancy, and support guarded seven-day Blob retention after an offsite restore rehearsal. No existing backup is deleted without verification of its corresponding Drive copy. Regression checks: `node --import tsx scripts/test-backup-resilience.ts` and `node --conditions=react-server --import tsx scripts/test-google-drive-backup-retrieval.ts`.

### 2026-07-29 - Shared Release Artist Editorials

- Managed artist profiles can open a linked vvviruz-catalog collaboration inside the artist-specific editorial layout without duplicating the release or splitting its lyrics, credits, streaming links, and annotations.
- Private collaborator previews may display stored lyrics before public lyric permission is confirmed; published pages continue to require both public lyrics enablement and explicit rights confirmation.
- Editorial previews send only the site origin to YouTube so embedded videos work without leaking private preview tokens.
- Added the reusable Jamar Rose seed workflow and profile asset for a Crimson Voltage private preview built around Shibuya, WHAT A DRAG, and BLITZ.

### 2026-07-13 - Public Site Settings Admin Controls

- Clarified the homepage music hierarchy so the first configured release is the hero and the next two are ordered supporting releases, with cover previews, reorder controls, public/admin links, collaborator context, stale-record cleanup, and deterministic fallback guidance.
- Added an ordered, SiteSettings-backed public-project approval list while preserving the existing hardcoded slugs as a backward-compatible fallback; explicitly saving an empty list now intentionally hides all project hubs without deleting categories or assignments.
- Added shared project eligibility diagnostics, homepage-placement status, artwork readiness, project preview links, and direct navigation to the existing category editor where public descriptions remain owned.
- Added Built for Motion enable/source controls using published releases and a safe Beast Mode fallback, plus editable homepage Insider Access CTA heading and description.
- Switched `llms.txt`, `/projects`, project hubs, and homepage project discovery to the same configured order and cache tags, and made the controlled project-description script preserve admin-authored copy unless `--force` is supplied.
- No Prisma migration, duplicate project model, page builder, editable SEO policy, or analytics-event configuration was introduced.

### 2026-07-13 - Project Hubs, Internal Linking, and Search Context

- Added controlled project discovery routes backed by existing release categories, with one shared allowlist and eligibility helper.
- Moved project-specific navigation out of the `/music` filter header while preserving legacy category URLs with `noindex, follow` and project canonicals.
- Added stable project structured-data IDs, corrected release genre output, expanded breadcrumbs, sitemap/robots coverage, and first-party project exploration events.
- Added a controlled content update script for Multiversus, Switch Series, Lover Boy, Massive Imitation, and future Off the Grid groundwork.

### 2026-07-12 - Brand Pillar Visual Refresh

- Replaced the electrically dense pillar icon set with a cohesive cinematic collection for Music, Fitness, Kai/Change, Nerdcore, and Tech.
- Standardized every carousel image around restrained black-glass hardware, aged-gold signal lighting, subtle grid texture, and clean 16:10 editorial framing.
- Added lightweight versioned WebP assets and automatic legacy filename resolution so existing Site Settings records adopt the new artwork without losing their editable pillar copy.

### 2026-07-12 - YouTube Playlist Context Links

- Added strict YouTube video and playlist URL parsing plus canonical per-song playlist-context targets in the form `youtube.com/watch?v=VIDEO_ID&list=PLAYLIST_ID`.
- Playlist membership saves now generate YouTube context links when both a song video and parent YouTube playlist are configured; changing the parent playlist refreshes compatible saved targets without disturbing legacy manual destinations.
- Refined public playlist-song pages by removing the playlist emblem, promoting YouTube to a full-width red tracked action, and allowing combined artist/title headings to wrap instead of truncating.
- Added the focused `npm run test:youtube-links` regression suite for share URLs, existing context URLs, invalid hosts, and missing playlist IDs.

### 2026-07-11 - Public Release Lyrics Layout v1

- Split public release detail pages into a compact artwork-and-identity hero followed by an editorial lyrics and media area.
- Moved full lyrics into the primary left reading column with normal document scrolling, preserved stored line breaks, and removed the fixed-height nested lyrics scrollbar.
- Kept the optional YouTube video in a responsive supporting rail, removed the Spotify iframe while preserving the Spotify listening action, and retained analytics, routes, metadata, structured data, and related-release behavior.
- Standardized shared public release cards into consistent title, collaborator, and three-line description rows so card actions align across the homepage, music library, and related releases.
- Removed the redundant `Current Preview` micro-label from Exclusives while preserving its configured preview title and delivery behavior.
- Verified the layout at 375px, 768px, 1024px, and 1440px with no horizontal overflow and graceful collapse when lyrics or media are unavailable.

### 2026-07-10 - Playlist Analytics Readiness v1

- Added stable playlist and event identity to first-party analytics, signed Short Link attribution handoff, UTM/fbclid preservation through playlist redirects and member navigation, original-referrer capture, sendBeacon fallback, and server-side event deduplication.
- Added separate measured-arrival and content-view semantics so internal playlist navigation cannot inflate paid landing counts; outbound actions are labeled stream-intent clicks rather than verified streams.
- Extended existing Attribution, Ad Lab follow-through, Meta Pixel/CAPI, encrypted/offsite backups, and restore flows to support playlists without creating a separate analytics system or summing overlapping Meta snapshots.
- Added a compact Playlist Detail Analytics tab with public and paid readiness, a 30-day first-party funnel, release/platform/source/campaign breakdowns, and clearly labeled lifetime Short Link totals.
- Added strict validation for newly changed platform destinations while retaining legacy mismatches as actionable paid-readiness issues, plus the rerunnable `npm run analytics:backfill-playlists` command for historical playlist events.

### 2026-07-10 - Signal Console Design Sweep and Public Listening Polish

- **Command Center visual system**:
  - Applied the SignalConsole visual foundation across the protected admin experience, including authentication, navigation, Releases, Release Detail, Roadmap, Promo, Copy Lab, Ad Lab, Attribution, Short Links, Audience, Public Site Settings, Appears On, Commissions, and Backups.
  - Standardized the primary console palette, status language, actions, surfaces, badges, and desktop/mobile spacing around semantic design tokens while preserving existing routes, workflows, calculations, and data behavior.
  - Refined Release Detail action docks so editor-style pages use a narrower, context-appropriate dock width without changing save, delete, autosave, or section-anchor behavior.
  - Added reusable `EmptyState`, `ErrorState`, and `LoadingState` primitives using the shared semantic state treatment, with the first empty-state migrations in Promo link hubs and Playlists.
  - Replaced the remaining raw playlist dashboard image with `next/image`, and began a page-by-page public token migration with semantic public navigation, brand, and status-strip tokens.
  - Removed credential-derived OAuth logging from the local Drive backup sync utility and corrected React callback lint false positives by moving response shapes out of callback bodies.

- **Public Signal Broadcast refresh**:
  - Reworked the homepage, music library, About, release detail, links, exclusives, commissions, and playlist campaign surfaces into a distinct public artist experience rather than mirroring the admin console.
  - Updated release cards so description blocks begin at a consistent height whether or not a collaborator is present, and renamed the homepage discovery prompt to **Pick a Poison**.
  - Refined release detail storytelling: platform actions and the About copy live in the main release card, category/project context remains public, and lyrics are integrated beside the artwork on larger screens with a readable mobile order and independently scrollable lyric pane.
  - Simplified public playlist campaign pages into focused track destinations: artist and song share one combined heading, cover art drives the backdrop, the subscription and playlist-follow/Grow the Asset modules were removed, and the shared public footer is used.
  - Updated Exclusives to use the current rectangular public action treatment and refreshed public cache keys so admin Site Settings changes reliably reach the public experience.
  - Replaced the clipped mobile public navigation strip with an accessible **More** menu, and changed the admin mobile Promo submenu from an injected horizontal list to a compact tool grid.
  - Audited legacy playlist follow behavior: the public follow CTA and emitter are gone, while the historical `playlist_follow_click` event and stored platform fields remain backward-compatible pending a deliberate versioned data-retention cleanup.

### 2026-07-07 02:22 -04:00

- **Insider Access Refactoring & Preview Player Cleanup**:
  - Simplified the unreleased preview system around a single unlisted YouTube preview watch link unlocked via email signup, refactoring exclusives into the "Insider Access" page experience.
  - Completely removed the persistent global footer preview player, multi-track preview catalogs, audio file uploads, and embedded YouTube player analytics.
  - Implemented robust, client-safe YouTube URL parsing supporting `m.youtube.com`, `music.youtube.com`, `youtube.com`, `youtu.be`, and `/shorts/`, resolving combinations of `v` and `list` query parameters while rejecting playlist-only URLs.
  - Added associated-release selection dropdown to exclusives admin settings, resolving derived preview metadata (title, cover artwork, description overrides) from the associated release.
  - Enforced Vault release exclusion in both the dropdown selection and server-side save validations using database category assignments.
  - Integrated a client-side warning indicator using the centralized release-stage helper to notify the administrator if the associated release is already live.
  - Secured the locked `/exclusives` view by ensuring that unlisted YouTube URLs and video IDs are never leaked in the locked HTML or client payload.
  - Created server-side analytics tracking for `exclusive_claim_success` (signup unlocks) and `exclusive_email_unlock_success` (token exchange links), sanitizing referrer tokens and emails.
  - Added client-side tracked links (`exclusive_preview_open`, `exclusive_discord_cta`) and page-view tracking.
  - Cleaned up codebase by deleting obsolete player components, uploads, and test scripts.
  - Created test suite `scripts/test-insider-access.ts` (unit tests) and `tests/insider-access.spec.ts` (Playwright integration tests).

### 2026-07-06 22:05 -04:00

- **Vercel Image Optimization & Performance tuning (Phase 2 & Targeted Phase 3)**:
  - Conducted automated browser-based measurements of the single-release cover artwork using Playwright, verifying it caps at exactly `542px` for viewports &ge; 1344px.
  - Replaced the single-release page sizes expression with the container-aware sizes formula: `sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) calc(100vw - 112px), (max-width: 1343px) calc(46vw - 74px), 542px"`.
  - Generated compressed derivatives for predictable static assets (1200px wide for the artist portrait, 800px wide for the 5 brand-pillar illustrations), reducing origin asset bytes, optimizer input size on cache misses, storage and transfer overhead, and work required when a new transformation is generated (e.g. artist portrait reduced from 2.58 MB to 846 KB) while preserving high-resolution master assets.
  - Updated `lib/site-assets.ts` defaults to load the optimized derivatives while respecting dynamic user-defined custom uploads.
  - Fixed ESLint React rules-of-hooks violations in `public-preview-player.tsx` by declaring state hooks unconditionally.
  - Added automated layout checks under `tests/measure-cover.spec.ts` and `playwright.config.ts` to verify breakpoints and caps.

### 2026-07-06 16:30 -04:00

- **Upcoming Preview Player & YouTube Exclusives Playlist**:
  - Implemented the public Upcoming Music Preview Player that cycles through 3–5 active unreleased track previews (shuffled per session using a shuffle-bag pattern, supporting play/pause/prev/next, muted toggling, and progress bar seeking).
  - Integrated the player in the persistent `public-site-chrome.tsx` at the bottom of public layouts, reserving page spacing and respecting mobile safe areas.
  - Implemented the unlisted YouTube playlist exclusives embed funnel: successful signups set a server-generated HttpOnly cookie (`vcc_exclusive_access`) and reload the exclusives page to display the unlocked experience.
  - Implemented a server-side exchange endpoint (`/api/exclusive/unlock?t=token`) for confirmation email links to set the access cookie and redirect cleanly to `/exclusives` without leaking tokens in the address bar.
  - Built a custom React wrapper `<YouTubeEmbedPlayer>` using the official YouTube IFrame Player API to track fine-grained play, pause, video change, completion, and error events in first-party analytics.
  - Standardized claim responses, made subscriber names optional, and wrapped Resend email campaigns in non-blocking try/catch blocks.
  - Excluded released content dynamically from settings validation using the centralized release stage eligibility check, and isolated the Vault releases from the preview player.
  - Conducted repository-wide cleanups: removed the obsolete direct exclusives track uploads and selectors, deleted the `/api/exclusive/upload` route, and completely deleted the deprecated `/api/exclusive/download` route and its repository dependencies.
  - Expanded first-party analytics schemas to explicitly support preview player events and exclusives player analytics.
  - Created a robust test suite `scripts/test-preview-player.ts` mapped to `npm run test:previews` to cover centralized YouTube parsing, legacy token query encapsulation, active count limits, timezone boundaries, name overrides, and eligibility.

### 2026-07-06 15:30 -04:00

- **Spotify Playlist Context Link Generator**:
  - Implemented server-side generation of direct Spotify context links (`https://open.spotify.com/track/[TRACK_ID]?context=spotify:playlist:[PLAYLIST_ID]`) to supply playlist playback context on mobile environments.
  - Added support for both `"generated"` and `"manual"` Spotify target modes, defaulting to manual for backward compatibility.
  - Created the shared `<SpotifyMembershipControls>` React component to manage track inputs, link-mode toggles, status badges, and copy/test action utilities.
  - Integrated the shared controls in `playlist-editor.tsx` and `release-detail-editor.tsx`.
  - Implemented automatic transactional bulk regeneration of membership links when a parent playlist's Spotify URL changes, returning a structured `SpotifyRegenerationSummary`.
  - Added validation to reject malformed non-empty Spotify source URLs while allowing empty optional URLs. Tolerates legacy malformed track URLs in bulk updates by clearing stale targets without blocking other valid regenerations.
  - Displayed parsed Spotify playlist ID feedback in the Platforms tab and integrated direct context-link actions in the Campaign Links builder tab.

### 2026-07-04 12:00 -04:00

- **Promo Playlist Campaigns v1**:
  - Introduced dedicated dynamic pages for growing streaming playlists through direct landing page CTAs and track link campaigns.
  - Built dynamic public routes `/listen/[playlistSlug]` and `/listen/[playlistSlug]/[releaseSlug]` that serve as clean hubs containing playlist-level follow CTAs and release-specific target streaming links.
  - Created the admin workspace playlist directory (`/admin/promo/playlists`) and the tabbed Playlist Detail Editor supporting member order sorting and position normalization.
  - Added hero placement support to pin a featured release at the top of the public landing page, which automatically clears if its membership is deactivated.
  - Integrated first-party analytics tracking for playlist campaigns, recording views (`playlist_page_view`), track click intent (`playlist_track_click`), and follow click intent (`playlist_follow_click`).
  - Added support for campaign pre-filled short link templates to facilitate Meta ad deployments.

### 2026-06-20 15:40 -04:00

- **Component Diagnosis Copy-Linkage Priority Guardrail Pass**:
  - Implemented a copy linkage coverage threshold check in the recommendation engine (`getUnifiedCampaignRecommendation`).
  - If copy linkage spend coverage is below 70%, Copy Angle and Copy Pair diagnosis are marked as `"Unavailable"` (showing as `"Unavailable"` in the UI instead of `"N/A"`), and their statuses are set to `"Low Data"` with descriptive weak linkage warnings.
  - Suppressed all Copy Angle and Copy Pair iteration candidate cards and primary Next Test Direction recommendations when copy linkage coverage is weak.
  - Updated Next Test Direction to prioritize Visual Format first (if narrow or needs challenger), followed by Song Section (if narrow or needs challenger), falling back to a recommendation to gather more data or link Copy Lab entries before diagnosing copy.
  - Removed all user-facing `"none"` fallback strings from coverage gaps, iteration candidates, and details descriptions, replacing them with clean fallback messages.
  - Constrained Visual Format and Song Section test candidates' `"What stays same"` descriptions to only list Copy Angle or Copy Pair components when they are explicitly known and copy linkage is reliable.

### 2026-06-20 15:30 -04:00

- **Ad Name Parser Visual Vocabulary and Fallback Fix Pass**:
  - Expanded the allowlist in `naming-parser.ts` to include `"cover"` and `"static"` as recognized visual formats, resolving `"Unparsed"` Creative Leaderboard errors for cover art and static video creatives.
  - Added `"verse4"` (and `"v4"`) to the song section recognition mappings.
  - Generified the revision format checker to support any generic `rev[0-9]+` and `edit[0-9]+` patterns (matching `rev1`, `rev2`, `rev3`, `rev4`, etc.).
  - Implemented a fallback convention-matching parser that checks if an ad name conforms to the `release_visual_songsection_revision` suffix structure. If a valid song section and revision are identified at the end of the name, it dynamically extracts the middle token as the visual format, allowing custom visuals to parse successfully without showing as `"Unparsed"`.

### 2026-06-13 16:10 -04:00

- **Campaign Readout Best/Worst Creative Guardrail Pass**:
  - Implemented best/worst creative and hook angle duplication guards in `createCampaignReadout` inside `ads-batch-dashboard.tsx`.
  - Used normalized alphanumeric name comparisons (`toLowerCase().replace(/[^a-z0-9]/g, "")`) to prevent matching creatives or copy angles from appearing as both best/top and worst/weak.
  - Implemented a meaningful-data data-volume guard ensuring a worst creative is not computed (displaying `"Not enough comparable creatives yet"`) if fewer than 2 creatives in the batch have meaningful data (spend $\ge \$10$ or results $\ge 5$).
  - Added a defensive check to output `"No weak hook isolated yet"` when the worst copy angle matches the best copy angle.
  - Renamed the dashboard display label from `"Worst Creative"` to `"Weak Creative"`.
  - Propagated the duplication and sample-size guards to the release-level campaign metrics resolver in `ads.ts` to ensure consistent intelligence reporting across Release Detail and intelligence panels.

### 2026-06-09 23:05 -04:00

- **Public Nav Label and Random Homepage Release Picks**:
  - Changed the default navigation label for the primary `/links` hub from `"Links"` to `"New Release"` in site settings and link hubs seed configurations.
  - Implemented dynamic normalization in the site settings merge step to map any existing settings with the label `"Links"` to `"New Release"` automatically.
  - Renamed the homepage showcase section header from `"Latest drops"` to `"Pick a Glitch"`.
  - Added a new dynamic catalog randomizer `getRandomPublishedReleases` to query and shuffle all published releases server-side per request, dynamically rendering 3 random releases on every page load.
  - Added helper/description text underneath the showcase section header: *“Three random tracks from the vvviruz catalog. Refresh for a new signal.”*
  - Ensured no impact to existing catalog layout ordering, detail pages, or admin workspace release lists.

### 2026-06-09 22:40 -04:00

- **Link Hubs UI Polish and Legacy Links Page Settings Cleanup Pass**:
  - Renamed the old Section 8 in the admin site settings editor to `"Link Hub Defaults"` and removed the redundant `"Campaign Release"` selector from the UI.
  - Retained the legacy `selected_release_id` database field in the backend settings object for backward-compatible fallback resolution.
  - Updated `/links` to check the `LinkHub` database record first, falling back to the legacy `selected_release_id` if no release is assigned, and then falling back to the latest featured release.
  - Added clear helper text under the primary `/links` hub row: *“If no release is assigned, /links falls back to the legacy/default featured release.”*
  - Polished Assigned Release dropdown selectors inside the Link Hubs settings panel with custom dark-mode background and text styling (`bg-[#121418] text-[#ece6da]`) on both select and option elements to ensure full readability.

### 2026-06-09 22:15 -04:00

- **Implemented Multi Link Hub Pages v1**:
  - Created dynamic root routing `[hubSlug]/page.tsx` that supports campaign-specific link landing hubs (e.g. `/links2`, `/links3`) while maintaining `/links` as the primary public page.
  - Implemented regex validation (`^links[0-9]*$`) on the dynamic root path to avoid interfering with `/about`, `/music`, `/vault`, or other static public pages.
  - Added the `LinkHub` model and database migrations (SQLite & Postgres client generation), automatically seeding the primary `/links` hub if missing.
  - Enforced protections on the primary `/links` hub: path renaming is disabled, it cannot be deleted, and its visibility toggle is locked to active.
  - Refactored `/links` layout into a reusable `<PublicLinkHubView />` component for shared rendering across all hubs.
  - Dynamically resolved and rendered enabled and visible campaign hubs (such as `/links` and `/links2`) in the public header menu.
  - Updated first-party analytics tracking, recording page view and outbound click intent events under `"page": "links"` while logging the unique `hubPath` (e.g. `/links2`).
  - Added a "Link Hub" segmentation breakdown tab on the Attribution dashboard showing views, clicks, and CTR per hub path.
  - Implemented the Link Hubs Settings panel in the admin Public Site configuration allowing full management of slug paths, release mapping, sort orders, and URL copy/open actions.
  - Added an "Active Link Hubs" widget to the Promo Home page displaying release title, slug, and copy/open buttons.

### 2026-06-09 13:35 -04:00

- **Ad Lab Creative Diagnostics Noise Removal Pass**:
  - Removed batch-level UTM tracking coverage warnings and overlapping snapshot range warnings from the Creative Diagnostics card grid.
  - Assigned these non-actionable campaign-level warnings to a new, non-rendered `data_warnings` metadata array inside the `AdImportBatchDetail` type definition to keep them query-accessible without cluttering the UI diagnostics cards.
  - Preserved first-party UTM tracking quality checks on the Attribution page.
  - Retained compact snapshot date warnings and source context information panels on the Ad Lab batch dashboard.
  - Ensured zero changes to calculations, dynamic import/merge logic, or underlying schemas.

### 2026-06-09 13:06 -04:00

- **Ad Timeline Winner/Movement Label Clarity Pass**:
  - Renamed snapshot-level column "Winner" headers to "Snapshot Leader".
  - Renamed row-level movement badges to use clearer terminology:
    - `"New Winner"` -> `"Took Lead"`
    - `"Held Lead"` -> `"Kept Lead"`
    - `"Underperforming"` -> Only used when the ad meets spend/result thresholds ($spend \ge \$10$, $results \ge 5$), has a valid CPR, and its CPR is worse than the batch average CPR (benchmark).
    - `"Lost Lead"` -> Used when an ad lost first place but is still performing acceptably.
    - Added `"No Change"` for stable, non-leading performance.
  - Separated raw statistical outcomes from movement. Raw confidence indicators (e.g. `"95% Confidence"`, `"90% Confidence"`, `"Directional Only"`, `"Insufficient Data"`) are formatted as confidence labels (`"High Confidence"`, `"Directional Only"`, `"Insufficient Data"`).
  - Explicitly compared the snapshot-level winner against the overall campaign control creative (computed via `getUnifiedCampaignRecommendation`). If they match, a green `"Campaign Control"` badge is rendered; otherwise, a warning note `"Differs from Campaign Control"` is displayed.
  - Set the `"Ad Timeline"` tab as the default active view in the Performance Memory section.
  - Enforced strict read-only safety, fully preserving existing schemas and calculations.

### 2026-06-08 15:02 -04:00

- **Implemented Promo Workflow Dropdown Navigation and Ad Lab Route Ownership Cleanup**:
  - Restructured navigation to implement a collapsible Promo dropdown menu with submenus for desktop (sidebar) and mobile (horizontal nav bar horizontal scroll).
  - Submenu links point to: Promo Home (`/admin/promo`), Copy Lab (`/admin/copy-lab`), Short Links (`/admin/short-links`), Ad Lab (`/admin/ad-lab`), and Attribution (`/admin/attribution`).
  - Added state track hook for `isPromoExpanded` which initializes to expanded state if user is currently browsing any of the five Promo routes or sub-routes.
  - Rendered nested submenu cards on desktop displaying the route title and its short description microcopy.
  - Created the Promo Home dashboard displaying the title "Promo Home", the campaign release/decision/import intelligence grid, and naming + UTM conventions guide.
  - Restructured the Ad Lab page to focus purely on Ad Lab operations, showing snapshot metrics, campaign scope filters, and batch lists always open and visible.
  - Added an "Import Meta CSV" primary CTA button pointing to `/admin/ad-lab/import`.

### 2026-06-04 12:51 -04:00

- **Implemented Component Iteration Candidate Consistency Fixes**:
  - Implemented `normalizeSongSectionToken` mapping song section names (like "Verse 1", "Chorus") case-insensitively to lowercase/space-free tokens (like `"verse1"`, `"chorus"`).
  - Implemented `getSuggestedPattern` to construct recommended patterns or template structures, ensuring template patterns (containing bracketed placeholders like `[new_visual]` or `[current_songsection]`) are explicitly labeled with a `"Suggested Template: "` prefix.
  - Refactored `Copy Angle` testing cards so that `whatChanges` lists both `Copy Angle + Copy Pair` and stays-same list does not include `Copy Pair`.
  - Refactored `Copy Pair` testing cards to only allow `Copy Angle` to stay the same if an alternate copy pair exists inside the same copy angle. If no alternate same-angle copy pair exists, it automatically recommends `Copy Angle + Copy Pair` challenger instead.
  - Added `buildStaysSame` helper that automatically filters out `"Copy Pair"` from the "What stays same" lists if copy linkage coverage is weak (under 70%) or the control copy pair is unknown.
  - Split the catch-all coverage test block from a single combined suggestion into two separate candidates: Candidate 1 (Test Visual Format), Candidate 2 (Test Song Section).

### 2026-06-03 21:50 -04:00

- **Implemented Creative Component Diagnosis & Iteration Recommendations v1**:
  - Implemented `readReleaseAdReports(releaseId)` query helper inside the repository layer to load raw ad reports with copy links and resolve effective copy links read-only on the fly.
  - Added a deterministic component diagnosis engine in `lib/ads/recommendations.ts` to evaluate component-level performance across Visual Format, Song Section, Copy Angle, and Copy Pair, determining statuses (Strong, Weak, Neutral, Low Data, Untested) and composing `nextTestDirection` automatically.
  - Integrated Component Diagnosis cards displaying Control Ad components, strongest/weakest elements, and narrow coverage warnings, alongside structured Iteration Candidates cards inside `ReleaseIntelligencePanel`.
  - Exposed coverage alerts in Ad Lab's Batch Action card linking to the Release Detail view for planning.

### 2026-06-01 00:00 -04:00

- **Implemented Copy Lab Legacy Duplicate Archive System v1**:
  - Added optional `archivedAt` (DateTime) and `archiveReason` (String) fields to the `CopyEntry` model in both SQLite and PostgreSQL schemas.
  - Created `scripts/archive-duplicates.ts` (with `.js` wrapper) to safely verify and soft-archive target duplicate families without mutating ad report links or carryover logic.
  - Added a dedicated "Archive State" filter dropdown (Active Only, Archived Only, Show All) in the Copy Lab library filters context.
  - Integrated "Archive Copy" and "Unarchive Copy" buttons and warning banners into `CopyDetailEditor`'s `StickyActionDock`.
  - Refined Ad Lab copy linkage dropdowns and leaderboards to support and badge linked archived copies cleanly, while filtering out unused archived copy candidates.

### 2026-05-31 22:25 -04:00

- **Release Detail Meta Snapshot Removal & Campaign Readout Polish**:
  - Removed the Meta snapshot summary metrics grid, overlapping snapshot warnings, and diagnostics highlights panel entirely from the Release Detail page, keeping raw metrics isolated inside Ad Lab.
  - Retained the Campaign Learning form and the Import History accordion (collapsed by default).
  - Polished the Strategic Campaign Intelligence panel by pruning the duplicated performer rows (Best Creative, Best Copy Angle, and Top Signal) which are already displayed in the Performance Memory summary cards.
  - Added a compact inline `Reference Creative` line under the Next Test Direction card displaying the active control ad name if populated.

### 2026-05-29 14:14 -04:00

- **Release Detail Next Test Direction Cleanup**:
  - Kept **Next Test Direction** as the primary strategic instruction and renamed the secondary suggestion area to **Contender Watchlist**.
  - Reframed tactical cards as low-data/starved retest candidates under a **Testing Backlog** eyebrow, with shorter causal caveat copy.
  - Added non-persistent copy-angle context so a watchlist contender can call out when it matches the current primary copy-angle direction.

### 2026-05-29 13:21 -04:00

- **Short Link Lifecycle Management v1**:
  - Added lifecycle status support to short links: `ACTIVE`, `ARCHIVED`, and `PAUSED`, while keeping existing `deletedAt` soft-delete behavior for rare destructive cleanup.
  - Updated `/p/[slug]` redirects so active and archived links continue redirecting/tracking clicks, paused links return a safe stopped response, and deleted links remain non-redirecting.
  - Added admin lifecycle controls for Archive, Pause, Restore, Update Destination, and Delete, plus Active/Archived/Paused/Deleted filters on `/admin/short-links`.
  - Updated Release Detail and Attribution short-link readouts so archived/paused campaign links keep historical stats visible instead of disappearing from campaign context.

### 2026-05-29 11:57 -04:00

- **Release Detail Action Dock Width Context Fix**:
  - Added a `variant` prop to [`components/sticky-action-dock.tsx`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/sticky-action-dock.tsx) so wide settings pages can keep the full-width dock while editor pages use a narrower action surface.
  - Updated Release Detail and Copy Detail to use `variant="editor"` (`max-w-[1100px]`) so the fixed bottom dock visually aligns with the main editor work area after the right-side sidebar cards scroll away.
  - Kept Public Site Settings on the default wide dock behavior and did not change save, delete, autosave, route, or anchor logic.

### 2026-05-29 00:30 -04:00

- **Rolling Snapshot Spend Guard**:
  - Updated Release Detail Creative Performance Memory and Copy Strategy Memory so overlapping Meta rolling snapshots no longer sum duplicated spend/results as if they were separate budget periods.
  - Component and copy performance tables now show the latest snapshot for spend/results when batch date ranges overlap, while fixed-period batches can still use combined totals.
  - Copy linking coverage now uses the latest snapshot in rolling mode, preventing linked/unlinked spend percentages from being inflated by repeated exports.
  - Updated the warning copy from "overlapping snapshot total" to "latest snapshot" so the campaign memory readout does not imply inflated lifetime spend.

### 2026-05-28 23:40 -04:00

- **Operator Mode Surface Cleanup v1**:
  - Collapsed Promo/Ad Lab snapshot metrics, release filtering, and import history into an **Ad Lab Operations** drawer so Promo stays focused on campaign workflow.
  - Collapsed Ad Lab creative diagnostics, strategy breakdown tables, and raw imported rows behind targeted drawers while keeping the Creative Leaderboard visible as the primary decision surface.
  - Changed Release Detail campaign history into a **Campaign Memory Details** drawer so archived test cycles remain available without dominating the release workflow.

### 2026-05-28 22:14 -04:00

- **Attribution Operator View Compression**:
  - Collapsed the Short Links and Meta ↔ /links Match Matrix sections into a new **Tracking Audit** `<details>` drawer, collapsed by default.
  - Match Matrix is displayed first inside the drawer, followed by Short Links (including the empty state).
  - Removed the unused `WinnerCard` component and its dead `Gauge`/`Radio` icon imports.
  - Reduces visible Attribution sections from 8 always-open to 5 always-open + 2 collapsed drawers.

### 2026-05-28 21:52 -04:00

- **Release Detail Performance Memory Consolidation v1**:
  - Implemented a unified [`components/performance-memory.tsx`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/performance-memory.tsx) wrapper component integrating Creative, Copy, and Timeline components.
  - Added a horizontal tab navigation menu to switch active view state between Creative Component Memory, Copy Strategy Memory, and Ad Timeline.
  - Positioned a top-level consolidated row of 5 summary cards: Best Control Ad, Best Visual, Best Song Section, Best Copy Angle, and Best Copy Pair.
  - Added prop overrides to the sub-memory components to hide redundant inner summary cards and outer panel decorations when nested inside the tabs.

### 2026-05-28 21:42 -04:00

- **Sticky Action Dock Right Overflow Alignment Fix**:
  - Restructured `fixed` position layout classes in [`components/sticky-action-dock.tsx`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/sticky-action-dock.tsx) to anchor to container padding offsets (`left-4 right-4 sm:left-6 sm:right-6 lg:left-[288px] lg:right-[32px]`) instead of `left-0 right-0 lg:left-64 px-4 sm:px-6 lg:px-8`.
  - This guarantees that when the dock centers on desktop, tablet, or mobile, it aligns perfectly with the boundaries of page content cards, completely resolving the right-side border overflow glitch.

### 2026-05-28 21:18 -04:00

- **Release Detail & Copy Detail Action Dock Visibility Fix**:
  - Configured `StickyActionDock` to accept a custom `maxWidth` prop to align the inner container on wide viewports (defaults to `max-w-[1600px]`).
  - Swapped `StickyActionDock` from `position="sticky"` to the default `position="fixed"` in both [release-detail-editor.tsx](file:///C:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/release-detail-editor.tsx) and [copy-detail-editor.tsx](file:///C:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/copy-detail-editor.tsx).
  - Passed `maxWidth="max-w-[1450px]"` to both docks so they align perfectly with the page container width and respect the desktop left-sidebar padding offset without poking out.
  - Verified sufficient bottom padding is present in both page shells to prevent inputs from being covered when scrolled to the bottom.

### 2026-05-26 00:09 -04:00

- **Implemented Command Center Sticky UI Standardization v1**:
  - Introduced two new reusable components: [`components/sticky-context-bar.tsx`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/sticky-context-bar.tsx) (for top context/search headers on listing pages) and [`components/sticky-action-dock.tsx`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/components/sticky-action-dock.tsx) (for bottom action/save docks on settings and editors).
  - Configured `StickyActionDock` to support both `fixed` positioning (with fade transition on scroll) and `sticky` positioning (container-aligned block).
  - Replaced the custom top bar on the **Releases page** (`components/releases-page-content.tsx`) with `StickyContextBar` using the existing scroll visibility threshold.
  - Replaced the custom bottom bar on the **Public Site Settings page** (`components/site-settings-editor.tsx`) with `StickyActionDock` in fixed mode.
  - Converted the action bar on the **Release Detail Editor page** (`components/release-detail-editor.tsx`) from a top sticky bar to a bottom floating action dock using `StickyActionDock` in sticky mode, keeping it always visible. Added `pb-36` to the page container to ensure bottom fields are reachable.
  - Simplified the top action bar in the **Copy Detail Editor page** (`components/copy-detail-editor.tsx`) to a clean header back-link breadcrumb, and moved all other actions to a bottom `StickyActionDock` in sticky mode with `pb-36` bottom padding on the main wrapper.
  - Enforced separation of the destructive actions (e.g. Delete Release, Delete Copy) on the left side of the bottom docks, away from the primary Save actions on the right side.

### 2026-05-25 23:28 -04:00

- **Consolidated Campaign Recommendation Messaging & UI Labels**:
  - Implemented a unified recommendation engine in [`lib/ads/recommendations.ts`](file:///c:/Users/regis/Desktop/Codex/vvviruzcommandcenter/lib/ads/recommendations.ts) that deterministically evaluates campaign performance data to output consistent campaign decisions, control creative selections, and next moves.
  - Aligned page roles and added context-specific recommendation cards:
    - **Ad Lab**: Renamed the "Next Test" card to **Batch Action** and displays the latest batch readout metrics and action plans.
    - **Attribution**: Renamed the "Recommended Next Move" card to **Funnel Verdict** and displays funnel streaming-intent conclusions.
    - **Release Detail**: Displays the unified **Campaign Decision** card and **Next Test Direction** section.
  - Implemented support for compound decisions (e.g. *Maintain / carefully scale the control + run an iteration test*).
  - Isolated and rendered data quality warnings (overlapping snapshots, weak UTMs, low sample sizes) separately in each UI view without replacing main decision text.
  - Enforced cautious, correlation-based phrasing rules across all generated recommendations and replaced references to "Hook" with "Copy Angle."

### 2026-05-25 16:22 -04:00

- **Implemented Desktop Left-Sidebar Navigation for Command Center**:
  - Re-organized the admin layout to include a persistent, fixed left-sidebar on desktop screen sizes (`lg` viewport).
  - Maintained the top horizontal navigation and header layout for mobile and tablet devices (`lg:hidden`).
  - Set the desktop sidebar to a fixed width of `w-64` (256px) and added appropriate `lg:pl-64` left-padding to the main content container in `app/admin/(protected)/layout.tsx` to prevent any overlapping.
  - Retained top-level navigation links only (Releases, Promo, Audience, Public Site, Commissions, Backups) and positioned the logout form/button cleanly at the bottom of the sidebar.
  - Preserved active route highlighting for the navigation links, including nested/related sub-routes under the "Promo" tab (such as Short Links, Copy Lab, and Attribution).

### 2026-05-25 15:58 -04:00

- **Updated Promo Intelligence Summary Naming + UTM Convention & Short Links UTM Preset Helpers**:
  - Expanded the Naming Convention card on the Promo page to **Naming + UTM Convention**, detailing both the Meta CSV ad naming structure (`release_visual_songsection_revision`) and its corresponding UTM parameter mapping.
  - Added a concrete example using the `mahoraga` release (`mahoraga_amv916_chorus_rev1`) demonstrating exactly how ad names map to `utm_content`.
  - Added a `useEffect` hook in `components/short-links-admin-page.tsx` to automatically pre-fill/suggest `utm_source=meta`, `utm_medium=paid_social`, and `utm_campaign=[release slug]` when a release is selected.
  - Updated the UTM presets guide and added explicit inline helper labels underneath the campaign and content fields, reinforcing the `Ad Name = utm_content` and `Release slug = utm_campaign` mapping conventions.

### 2026-05-25 15:44 -04:00

- **Extracted Discovery Quality Checklist & Added to Releases Dashboard**:
  - Extracted the computed Discovery Quality checklist logic (`getDiscoveryChecklist` and `getDiscoveryReadinessLabel`) from `components/release-detail-editor.tsx` and moved it into the shared `@/lib/releases` utilities.
  - Added discovery quality fields (`discovery_status`, `discovery_passed`, `discovery_warning`, `discovery_missing`) to the `ReleaseSummary` type definition in `lib/types.ts`.
  - Updated `summarizeRelease` in `lib/releases.ts` to compute these discovery metrics at the DTO level, ensuring all page fetches automatically receive populated discovery quality metadata.
  - Updated `components/releases-page-content.tsx` to display a compact Discovery Quality readout on each release card/row showing the color-coded status (`Ready` in green, `Needs polish` in amber, `Missing essentials` in red) along with the passed, warning, and missing counts.

### 2026-05-25 15:33 -04:00

- **Promo Hub Reorganization and Navigation Cleanup**:
  - Removed "Short Links" and "Attribution" links from the main admin navigation bar to reduce visual clutter and simplify entry points.
  - Keep both routes active, fully functional, and accessible through the Promo page workflow strip.
  - Added navigation routing checks to ensure the "Promo" navigation item remains highlighted as active when visiting Promo-related sub-routes directly (`/admin/short-links`, `/admin/attribution`, `/admin/copy-lab`).
  - Removed the "Import Meta CSV" primary CTA button from the Promo page header card, centralizing all campaign setup and execution tools within the Promo workflow strip.

### 2026-05-23 05:25 -04:00

- **Implemented Creative Diagnosis & Next Test Suggestions v1**:
  - Built a 100% deterministic, rule-based diagnostic engine to analyze Meta CSV import metrics, copy linkages, and first-party attribution data.
  - Implemented per-ad diagnostics in the Ad Batch Dashboard displaying actions, evidence, and confidence indicators.
  - Implemented Release-level strategic Next Test Suggestions inside the Campaign History tab to suggest untested copy/visual/song-section combinations based on performance.
  - Added a first-class `data-quality-warning` diagnostic type to flag low sample size, weak UTM tracking coverage, overlapping batch snapshots, and missing retention metrics.
  - Enforced wording rules: used "Maintain / Consider Scaling," avoided causal wording like "caused" or "proves," and added a prominent Causal Caveat warning to the recommendations.
  - Maintained complete read-only safety, compact styling, and full compiler and linter compliance.

### 2026-05-21 23:00 -04:00

- **Refactored Copy Lab to serve as a reusable copy-pair library**:
  - Rebranded Hook Type to Copy Angle and Hook to Hook Text across creation forms, editors, dashboards, and tables.
  - Hid Content Type and Song Section from primary workflows, moving them to a collapsed "Legacy / Optional Metadata" section in editors and forms without breaking existing records or database schemas.
  - Streamlined library grouping options to Release, Copy Angle, and Flat.
  - Refactored Copy Performance Memory backend (`readCopyPerformanceMemory`) to aggregate based on CopyEntry (copy pair and angle) and parsed ad name attributes (visual, song section, and revision).
  - Adopted a clean two-line layout for Copy + Song Section Combo tables to avoid unreadable labels.
  - Appended `(Legacy)` to Content Type and Song Section badges on the Release Detail campaign history list.

### 2026-05-21 22:17 -04:00

- **Implemented `/llms.txt` support for the public site**:
  - Added a dynamic Route Handler at `/llms.txt` returning a structured, plain-text summary of the public vvviruz site for AI agents.
  - Configured canonical base URLs using `PUBLIC_SITE_URL` and `NEXT_PUBLIC_SITE_URL` with a standard fallback.
  - Documented site overview, key public pages, catalog structure, major series groupings, early access preview setup, vault plans, and commissions entry points.
  - Excluded all `/admin` routes, subscriber metrics, campaign data, and private endpoints.

### 2026-05-21 18:30 -04:00

- **Attribution Dashboard IA Simplification**:
    - Reduced the visible dashboard to a decision-focused flow: executive summary, campaign funnel, attribution quality, current winners, short links, and the Meta-to-`/links` match matrix.
    - Moved raw `/links` analytics, daily breakdowns, campaign platform/source/link/UTM details, and recent link-hub trend tables into collapsed Advanced Diagnostics.
    - Made Short Links compact when no release-linked short links exist, avoiding multiple zero-state cards and empty tables by default.
    - Added a Campaign History anchor on Release Detail so Attribution can link to deeper archived campaign decisions without duplicating that analysis.

### 2026-05-21 17:48 -04:00

- **Promo Page Information Architecture Simplification**:
    - **Cleaned Up Redundant Feature Links**: Removed duplicate large cards for Copy Lab and Attribution tools already featured in the navigation header and the campaign workflow strip.
    - **Demoted Photo Lab**: Moved the Coming Soon Photo Lab tool to a compact, secondary "Future Tools" section near the bottom of the page to prevent visual competition with active workflow tools.
    - **Campaign Intelligence Summary**: Added a high-level summary panel displaying the current release status, latest import batch details, latest archived decision details, and a quick reminder of the naming convention (`release_visual_songsection_revision`).
    - **Enhanced Naming & Branding**: Consolidated the page title to "Promo" and adjusted the description to align with its role as a campaign workflow hub.

### 2026-05-21 17:05 -04:00

- **Copy Pair Performance Memory v1**:
    - **Robust Copy Link Carryover**: Improved copy-link carryover logic by searching all older batches for the same release and normalized ad name when the immediate previous batch has no matching link.
    - **Existing Schema Only**: Built the feature on top of the existing database schema without adding new database fields or migrations.
    - **Aggregated Performance Metrics**: Added `readCopyPerformanceMemory(releaseId)` to aggregate Copy Pair, Copy Angle, Copy Song Section, Copy + Visual Combo performance, and an Unlinked Ads Summary.
    - **Copy Angle Grouping**: Grouped copy performance by "Copy Angle" (mapping to `CopyEntry.hookType`) and Title-Cased the strategy types to avoid confusion with song sections/hooks.
    - **Winner Thresholds**: Implemented strict winner rules: Efficiency Winner requires spend >= $10 and results >= 5; Volume Winner requires spend >= $10. Low-data rows are explicitly crowned with "Needs More Data" rather than a winner status.
    - **Coverage Metrics**: Calculated coverage details: linked/unlinked spend and linked/unlinked ad counts and percentages. Show a clear warning when unlinked spend exceeds 10%.
    - **Follow-Through Mapping**: Leveraged existing first-party follow-through records to attribute outbound streaming clicks as a secondary metric.
    - **Campaign History UI**: Rendered the compact, dark-themed `<CopyPerformanceMemorySection />` under Release Detail → Campaign History, with collapsible/stacked tables.


- **Ad Performance Timeline v1**:
    - **Chronological Ad Matrix**: Implemented a dynamic ad-level matrix visualizer comparing performance across chronological snapshot uploads.
    - **Plain Threshold Reliable Winners**: Applied a plain threshold rule where a reliable winner requires spend >= $10 and results >= 5.
    - **No Reliable Winner State**: Supported a clear "No Reliable Winner" status when no ads meet the threshold, showing the lowest-CPR low-data ad as a secondary note rather than the main winner.
    - **Conservative Movement Labels**: Designed cell badges to track New Winner, Held Lead, Rebounded, New Entrant, and Needs More Data conservatively.
    - **Lost Lead Summary Note**: Added a dedicated snapshot/column-level note identifying when the previous winner lost the lead in the current snapshot, avoiding noisy cell labels.
    - **Conservative Normalization**: Utilized conservative normalization (trim, lowercase, whitespace collapse) that preserves underscores and revision-level distinctions.
    - **Overlapping Snapshot Warnings**: Added clear timeline-level and column-level notices for overlapping snapshot periods, preventing incorrect summed representations.

### 2026-05-21 15:45 -04:00

- **Campaign Naming Parser & UI Refactor**:
    - **Simplified Naming Convention**: Updated ad-name parsing and UI to support the `release_visual_songsection_revision` format.
    - **Refactored Parser Fields**: Aligned parser with four core fields (`release`, `visual`, `songSection`, `revision`).
    - **Mutually Exclusive Song Sections**: Added support for mutually exclusive song section tokens (`chorus`, `hook`, `verse1`, `verse2`, `verse3`, `intro`, `bridge`, `outro`), with backward-compatible mapping of legacy `v1`/`v2`/`v3` to `verse1`/`verse2`/`verse3`.
    - **Ambiguity Detection**: Implemented checking for multiple song section tokens in one ad name, marking them as `"Ambiguous"` rather than silently treating them as separate fields.
    - **Revision Tokens**: Constrained revision parsing strictly to explicit tokens (`rev1`, `rev2`, `rev3`, `edit1`, `edit2`).
    - **Visual Parsing Pattern**: Configured visual parsing to match exact tokens (`2screens`, `perf`, `performance`) and `amv` followed by optional digits (e.g. `amv916`).
    - **Placement Removal**: Removed Format/Placement dimensions from the Creative Performance Memory.
    - **UI Renames & Cleanup**: Renamed UI tables and summaries to "Song Section Performance" and "Best Reusable Song Section". Removed Version and Format/Placement performance views, and render Revision Performance conditionally only when explicit revision tokens exist.
    - **Dynamic Recomputation**: Preserved all historical database imports and batches, dynamically parsing and aggregating values from raw ad names.

### 2026-05-21 14:02 -04:00

- **Creative Performance Memory v1**:
    - **Dynamic Performance Rollups**: Implemented a dynamic component performance breakdown system grouping historical ad performance by parsed naming components (Visual, Hook, Format, Version) without requiring database schema changes.
    - **Top-Level Interpretation Summary**: Added a top-level interpretation grid to highlight Best Reusable Visual, Best Reusable Hook, Volume Winner, Efficiency Winner, and Strongest Confidence Signal.
    - **Conservative Winner Thresholds**: Applied strict thresholds for summary highlights: Efficiency Winner requires $\ge \$10$ spend and $\ge 5$ results; Best Visual/Hook require $\ge \$10$ spend (warning if seen in only 1 batch); Strongest Confidence Signal requires $\ge \$5$ spend, $\ge 100$ impressions, and passes statistical significance testing.
    - **Overlapping Snapshot Validation**: Implemented automatic detection of overlapping date ranges across imported batches, displaying warnings and clearly labeling aggregated spend and results as "overlapping snapshot total" or "snapshot-based" to prevent double-counting.
    - **Strict Trend Labeling**: Introduced a conservative trend classification engine: labels display "Improving" when CPR improves by $\ge 15\%$, "Fading" when CPR worsens by $\ge 15\%$, "Stable" when movement is small, and "Needs More Data" when there are fewer than 2 batches or low spend/results.
    - **Unified UI Integration**: Integrated the new breakdown tables and interpretation summary cards seamlessly within the existing Campaign History tab of the Release Detail page.

### 2026-05-21 13:35 -04:00

- **Command Center Styling & Usability Refinements**:
    - **Checklist Flexibility**: Decoupled release stages sequentially by removing disabling checkbox restrictions in the admin editor. Users can check/uncheck milestones in any order while preserving warning instructions and strict Public Publish validation.
    - **Photo Lab Preview & Hierarchy**: Swapped the Cover Art button styling to make "Choose Cover Art" primary and "Photo Lab (Preview)" secondary. Refactored the Photo Lab dashboard as a beautiful, dark-themed "Coming Soon" workspace displaying upcoming canvas tools, aspect ratio generators, and color swatches with links to active workflows.
    - **Navigation Reordering**: Preserved Attribution as a top-level nav item and updated CommandCenterNav ordering to Releases, Promo, Attribution, Short Links, Audience, Public Site, Commissions, and Backups.
    - **Commissions Dark-Theme & Settings Padding**: Aligned commissions tables, borders, and status badges to premium dark-theme variables. Relocated the Settings Save dock to the bottom, implementing responsive compact layouts on mobile and adding a `pb-36` section padding offset to prevent overlapping settings inputs.

### 2026-05-20 18:05 -04:00

- **Operator Mode UX Prep**: Added focused navigation and decision-support polish before deeper campaign use.
    - Added a Promo workflow strip that connects Copy Lab, Short Links, Meta CSV import, and Attribution in the intended operator order.
    - Added section anchors to Release Detail and Public Site Settings so long admin workflows are easier to jump through without changing underlying behavior.
    - Elevated Ad Lab batch pages with a Decision Summary panel above the metric grid and clarified Short Links UTM helper copy.

### 2026-05-20 17:20 -04:00

- **Campaign History Timeline v1**: Added a release-level timeline for archived Ad Lab test cycles.
    - Release Detail now shows locked campaign decisions newest-first, including reviewed date, final decision, notes, reporting window, batch type, spend, results, cost per result, top creative, parsed creative components, and confidence signal.
    - Added a Previous Winner vs Current Winner comparison when an archived cycle and current unarchived batch exist, with overlapping date ranges labeled as snapshot comparisons instead of summed totals.
    - Kept archived records immutable and reused existing `AdCampaignLearning` archive fields without adding new database schema.

### 2026-05-20 14:20 -04:00

- **Supabase RLS Advisor Patch**: Added `scripts/supabase-rls-v1.1.sql` for the latest Security Advisor findings.
    - Enables RLS on `public."CommissionRequest"` and `public."short_links"` without adding public policies.
    - Updated the RLS baseline documentation so newer private/admin tables stay aligned with the production security posture.

### 2026-05-20 14:02 -04:00

- **Vault / Exclusives Polish v1.1**: Tightened the early-access and Vault funnel behavior.
    - Allowed first-party `/vault` page-view and CTA-click analytics through the existing analytics endpoint while keeping unsupported event names rejected and Meta forwarding limited to `/links`.
    - Made `/exclusives` claim responses mode-aware so Email Only and Notify Me modes do not expose browser unlock/download URLs.
    - Added an admin readiness preview for the Early Access Preview offer showing the current mode, what visitors receive, and the setup state.
    - Updated stale admin copy to point to `/exclusives` while preserving the legacy `/exclusive` redirect.

### 2026-05-20 12:43 -04:00

- **Public Release Structured Data**: Added server-rendered JSON-LD on public release detail pages.
    - Release pages now emit `MusicRecording` schema with vvviruz as `byArtist`, collaborator credits when present, release date, description, artwork, sameAs streaming/video links, category/project context, and public lyrics only when lyrics are already enabled publicly.
    - Added a clean `BreadcrumbList` graph for `/music` > release pages without changing public metadata behavior or adding database fields.

### 2026-05-20 04:56 -04:00

- **Public Long Description Content Polish**: Added a repeatable content update script for all 22 currently published release-story drafts.
    - Run `npm run content:update-public-long-descriptions` with the target `DATABASE_URL` to apply those `publicLongDescription` updates to local or production data.
    - Included the extra context pass for `BOSSS`, `Alphabetical`, `Introduction`, `Lover`, and `Real`.
    - The drafts deepen AI-search and fan-facing context without changing public release page code or adding new database fields.

### 2026-05-20 16:00 -04:00

- **Campaign Intelligence History v1.2**: Extended the Ad Lab batch dashboard with ad name parsing, statistical confidence signals, and a permanent Lock & Archive Test Cycle workflow.
    - Added `lib/ads/naming-parser.ts`: a soft delimiter parser (`_` and `|`) that extracts Visual, Hook, Format, Version, and Release prefix from ad names following the `release_visual_hook_format_version` convention. Unrecognized tokens are marked `Unparsed` rather than blocking imports.
    - Added `lib/ads/stats.ts`: a z-score proportion test comparing each ad's conversion rate (or CTR as a fallback) against the batch average. Results are labeled **Confidence Signal** with values ranging from `"Directional Only"` to `"95% Confidence (High)"` and underperforming equivalents. Output is further labeled `"Conversion-based"` or `"CTR-based"` to prevent confusing click interest with streaming conversion intent.
    - Added Visual, Hook, Format, Version, and Confidence Signal columns to the Creative Leaderboard table. Parsed columns show `Unparsed` in muted text when a token cannot be classified.
    - Extended `AdCampaignLearningRecord` type with `reviewed_at`, `reviewed_by`, `final_decision`, and `human_override_notes` archive fields.
    - Updated `saveAdCampaignLearning` to guard against writing to locked records; added `archiveAdCampaignLearning` that permanently stamps `reviewedAt`, `reviewedBy`, `finalDecision`, and `humanOverrideNotes`. No unlock flow in v1.
    - Updated `/api/ads/batches/[batchId]/learnings` to route `archive: true` payloads to the archive function, setting `reviewedBy` automatically from the authenticated session username.
    - Added a **Lock & Archive Test Cycle** button and confirmation dialog to the Notes and Overrides panel. The form becomes read-only once a cycle is archived. A permanent green **Archived Test Cycle** banner appears above batch metadata showing lock timestamp, reviewer, final decision, and human override notes.

### 2026-05-20 04:12 -04:00

- **Public Release Context v1.1**: Improved public release discovery context without adding new database fields.
    - Added subtle `Part of` category/project chips to public release detail pages, linking to the matching `/music?category=...` filtered view.
    - Updated related-release selection to prioritize same category/project releases first, then same release type, then recent published releases as fallback.
    - Kept draft/unpublished releases excluded from public related-release surfaces and preserved existing metadata behavior.

### 2026-05-19 23:34 -04:00

- **Line Ending Hygiene**: Added repository-level `.gitattributes` so text/code files normalize to LF while Windows command files and binary media/database assets are handled safely.
    - Audited the working tree for CRLF normalization noise caused by Windows `core.autocrlf=true`.
    - Normalized existing tracked text files to LF without changing app behavior.
    - Marked binary/image/media/database assets as binary to avoid unsafe line-ending conversion.

### 2026-05-19 23:04 -04:00

- **Release Workflow Polish v1.1**: Reduced release-management confusion without changing the core workflow.
    - Centralized release stage progression and blocker logic through `lib/release-planning.ts` so Release Detail, summaries, and roadmap planning share one source of truth.
    - Clarified readiness language around **Internal Progress**, **Public Publish Ready**, and **Discovery Quality**.
    - Replaced stale `Promo Lab` UI labels with `Ad Lab` or `Attribution` when links point to those tools.
    - Expanded Releases search to match collaborator name, slug, UPC, and ISRC in addition to title, type, status, and date.
    - Added a lightweight Release Detail Short Links readout with active link count, total clicks, top link, and a `Create Short Link` CTA.

### 2026-05-19 15:08 -04:00

- **Audience Reliability Patch v1.1**: Hardened the email capture and campaign-send path without adding new marketing automation.
    - Added a server-side campaign send lock so already-sending campaigns reject duplicate send requests.
    - Enforced server-side email-copy validation for Email Only and also-send-email exclusive offer modes.
    - Validated private external preview URLs so only safe `http://` and `https://` links can be saved or used.
    - Clarified the default `/exclusives` consent copy around receiving the preview, future updates, and unsubscribe availability.
    - Expanded admin subscriber CSV exports with UTM, referrer, landing page, offer mode/name/context, and consent/unsubscribe status columns.
    - Added stale `PublicRateLimit` cleanup to the existing cron backup maintenance path.

### 2026-05-20 15:16 -04:00

- **Story-First Public Release Layout**: Reorganized the public release detail layout to emphasize content and storytelling.
    - Moved the "About this track" section above the streaming buttons.
    - Added a small, clean "Listen now" section header above the streaming platform buttons.
    - Enforced that if `publicLongDescription` exists, `publicDescription` is hidden from the detail page, but if `publicLongDescription` is missing, `publicDescription` displays as the fallback text inside the unified "About this track" card.
    - Preserved all other surface cards, metadata, schema properties, and analytics configurations.

### 2026-05-20 15:10 -04:00

- **Public Release Detail Page Description Overlap Fix**: Modified public release detail pages to only display the short summary description (`publicDescription`) if the extended `publicLongDescription` is missing.
    - If `publicLongDescription` is present, `publicDescription` is hidden from the visible detail layout to avoid overlap/redundancy.
    - If `publicLongDescription` is empty, `publicDescription` displays as the fallback text.
    - Metadata fallbacks, Open Graph descriptions, JSON-LD, homepage/list cards, and links cards continue to use `publicDescription` as expected.

### 2026-05-20 15:00 -04:00

- **Public Release Page Layout Polish**: Reorganized the public release detail page description fields to avoid repetition.
    - Kept the public summary description as the lead paragraph near the title.
    - Moved the public long description into a dedicated, visually distinct "About this track" card section located below the streaming buttons.
    - Conditionally hide the "About this track" section if the public long description is empty.
    - Preserved all existing lyrics, streaming button links, metadata, Open Graph, and JSON-LD schema behavior.

### 2026-05-19 14:33 -04:00

- **Short Links to Attribution Handoff v1**: Added optional release, campaign label, and content label context to Short Links.
    - Short Links can now be created or edited with a linked release plus creator-friendly campaign/content labels while existing standalone links keep working.
    - Attribution now shows a lightweight short-link readout for the selected release with total clicks, active link count, top link, and campaign/content labels.
    - Added SQLite/Postgres Prisma schema support and included short links in Drive restore handling so backup snapshots preserve the new context fields.

### 2026-05-19 01:05 -04:00

- **Short Links UTM Presets**: Added optional UTM fields to `/admin/short-links` so campaign URLs can be built without manually editing query strings.
    - Added source and medium preset buttons for common campaign values while still allowing custom input.
    - Added a live final-destination preview and server-side URL merging that preserves existing query parameters while overwriting matching UTM keys when form values are provided.

### 2026-05-19 00:50 -04:00

- **Backups Restore Drill Verified**: Successfully restored production Command Center data into the local development environment.
    - Confirmed production and local data are now aligned after restore.
    - Validated that the backup/restore workflow is usable for real recovery, not just artifact generation.
    - No production restore was performed.

### 2026-05-19 00:50 -04:00

- **Admin Command Dock Fix**: Replaced the fragile sticky-header behavior on `/admin/releases` and `/admin/site` with fixed desktop command docks.
    - Releases now keeps search, result count, Roadmap, and New Release controls reachable after the large planning card scrolls away.
    - Public Site management now keeps save status, Save Site Settings, and Back to Dashboard controls reachable while editing long settings sections.

### 2026-05-19 00:09 -04:00

- **Admin Sticky Section Fixes**: Reworked sticky behavior for the Releases and Public Site management top panels.
    - Removed the fragile duplicate mini-toolbar pattern that faded in/out with IntersectionObserver state.
    - Made the actual top panels sticky on desktop so search, release actions, save status, and site settings actions remain stable while scrolling.
    - Moved the Release Detail status dock sticky behavior from the individual card to the full right-side sidebar stack to avoid card overlap while preserving normal mobile flow.
- **Exclusives Page Cleanup**: Removed the small hardcoded preview-eyebrow text above the early-access track title so the card reads cleaner and stays controlled by the core offer title.

### 2026-05-18 18:34 -04:00

- **Production Public Homepage Hotfix**: Hardened the shared public release Discovery metadata helper so cached or legacy release objects without the newest Discovery keys cannot crash `/`.
    - Public metadata fallbacks now tolerate missing, null, or partial release fields and still resolve safe SEO title, description, social copy, and cover alt text values.
    - Public release serialization now normalizes optional media, streaming, and Discovery fields to strings before they reach public components.

### 2026-05-18 18:24 -04:00

- **Discovery QA Pass**: Verified the v1 Discovery system against real local release records: `Mad Bunny` as published, `Multiversus: Aokiji vs. Esdeath` as draft, and `Multiversus 1 Remake (Meruem vs Beru)` as an incomplete draft.
    - Temporarily wrote and reloaded Discovery metadata on local records, confirmed fallback behavior, verified draft releases remain hidden from public published-release queries, then restored the temporary QA values.
    - Confirmed public release surfaces and the Release editor checklist are wired to the shared Discovery metadata and readiness logic.

### 2026-05-18 18:10 -04:00

- **Public Discovery Metadata Verification**: Centralized public release metadata fallbacks so public release pages, home featured cards, music cards, and the `/links` campaign page use the same Discovery metadata rules.
    - Public release detail and `/links` metadata now prefer dedicated SEO/social fields and include Open Graph plus Twitter metadata where release artwork exists.
    - Image alt text on public release cards and featured/link surfaces now uses `Cover Art Alt Text` with the generated `{title} cover art` fallback.

### 2026-05-18 18:02 -04:00

- **Discovery Quality Checklist**: Upgraded the Release editor Discovery checklist into a computed readiness readout with `Ready`, `Needs polish`, and `Missing essentials` labels.
    - Each item now shows `Passed`, `Warning`, or `Missing` based only on existing release fields and fallbacks.
    - The checklist remains visual guidance only and does not block saving or change public publishing rules.

### 2026-05-18 14:35 -04:00

- **Persistent Discovery Metadata**: Added release-level Discovery fields for SEO titles, meta descriptions, cover art alt text, social share titles, and social share descriptions.
    - Wired the new fields through Prisma, release hydration, repository save/read flows, the Release editor Discovery section, and public release metadata.
    - Public release pages now prefer dedicated Discovery metadata when available while preserving existing public summary and release story fallbacks.

### 2026-05-18 14:00 -04:00

- **Release Page Information Architecture**: Refactored the Release edit page into clearer Overview, Media, Discovery, and Promo Summary areas.
    - Moved public URL, public summary, extended release story, lyrics visibility, visibility readouts, generated cover alt preview, schema status, and discovery checklist into a dedicated Discovery workflow.
    - Reframed media fields around cover art, lyrics, streaming links, and featured video while keeping release planning and tasks tied to the release source-of-truth.
    - Added a sticky action bar and sticky release status dock so save controls, planning status, blockers, and public visibility stay reachable during long release edits.

### 2026-05-18 13:07 -04:00

- **Short Links V1**: Added a protected `/admin/short-links` admin tool for creating and managing branded short links.
    - Added destination URL validation, optional lowercase custom slugs, auto-generated unique slugs, copy/open/delete actions, and soft deletes.
    - Added public `/p/[slug]` redirect handling that increments click counts before redirecting and returns 404 for deleted or unknown slugs.
    - Added the `short_links` database table to SQLite/Postgres Prisma schemas, local migration, backup snapshots, and snapshot import/export flows.
 
### 2026-05-15 22:05 -04:00

- **Hybrid Sticky Toolbar for Long Pages**: Implemented a hybrid sticky pattern to improve usability on long admin pages without wasting screen space.
    - **Sticky Main Nav**: Confirmed the main admin navigation stays sticky at the top.
    - **Normal Full Headers**: Full header cards on Public Site Management and Releases pages now scroll away naturally instead of being permanently sticky.
    - **Compact Sticky Toolbars**: Added compact toolbars that appear only after scrolling past the full header cards, containing essential controls like Save, Search, Roadmap, and New Release.
    - **Synced Search**: The sticky search input on the Releases page stays in sync with the main search input.

### 2026-05-15 20:40 -04:00

- **UI Cleanup and Sticky Header**: Refined the Site Settings and Promo Lab interfaces.
    - **Sticky Site Settings Header**: Moved the "Save Site Settings" button into the "Public site management" card and made it sticky at the top for easier access while scrolling.
    - **Promo Lab Cleanup**: Removed the "Campaign Decisions" section (Campaign Intelligence and Imports / Ad Data cards) from the Promo Lab hub.

### 2026-05-15 16:30 -04:00

- **Promo Hub Rebranding & Hierarchy Optimization**: Refined the promotion workflow by simplifying the main navigation and organizing tools into a logical hierarchy.
    - **Renamed Nav to "Promo"**: Simplified the main admin navigation label to "Promo" for faster scanning, while maintaining "Promo Lab" as the internal branded page title.
    - **Logical Tool Grouping**: Reorganized the Promo Lab hub into distinct sections: **Creative Tools** (Copy & Photo Lab), **Tracking & Validation** (Attribution), and **Campaign Decisions** (Intelligence & Data).
    - **Interactive Handoffs**: Added internal anchor navigation for Campaign Intelligence and Ad Data, allowing users to jump directly to readouts or batch management from the hub.
    - **Standardized Subtitle**: Updated the hub mission statement: "Plan, test, track, and learn from every release campaign."
    - **Safe Routing & Nav Cleanup**: Fully removed legacy "Photo Lab" and "Copy Lab" top-level links, centralizing all creative ops under the unified Promo hub while preserving all existing deep-links.

### 2026-05-15 15:30 -04:00

- **Unified Commissions Infrastructure**: Streamlined the services offering by merging "Hook" and "Verse" commissions into a single unified card.
    - **Unified "Custom Hook / Verse" Card**: Replaced separate service cards with one unified $50 offering, simplifying the fan choice and reducing friction.
    - **Admin-Side Page Control**: Added a "Commissions Page Enabled" toggle and full content management for the commissions page (eyebrow, title, subtitle, card copy, and closed message) under Public Site Settings (Section 15).
    - **Dynamic Availability**: Implemented a "Commissions Closed" state that automatically renders a placeholder message when the artist is at capacity, without requiring a code change.
    - **Intelligent Navigation**: Configured the public header to show the "Commissions" navigation link only when the page is enabled in admin settings.
    - **Unified Service Type**: Updated the request submission flow to use a stable `Hook / Verse` identifier while maintaining backward compatibility for existing service records.

### 2026-05-14 21:20 -04:00

- **Vault Separation & Dedicated Teaser Page**: Decoupled "The Vault" concept from the `/exclusives` Early Access Preview flow to prepare for future paid products.
    - **Dedicated /vault Route**: Created a standalone public teaser page for "The Vault EP" featuring a future-focused direct-to-fan positioning (Off-Platform, High Quality, Digital Extras).
    - **Admin Toggle & Control**: Integrated Section 14 into the Public Site settings with a global "Vault Page Enabled" toggle and full copy/benefit card editing.
    - **Disabled State Redirect**: Configured `/vault` to automatically redirect to `/exclusives` when the page is disabled, ensuring a clean visitor experience.
    - **Clean Exclusives Flow**: Removed the Vault teaser from the `/exclusives` page to keep it strictly positioned as an "Early Access Preview" for upcoming DSP releases.
    - **Vault Analytics**: Implemented `VaultPageAnalytics` to track page views and CTA clicks specifically for the new Vault teaser.
    - **Dynamic Navigation**: Added conditional logic to the public header to show the "Vault" nav link only when enabled in admin.

### 2026-05-14 19:30 -04:00

- **Early Access Preview Repositioning**: Shifted the strategy for the public `/exclusives` page.
    - Rebranded "Exclusive Track" and "Vault" language to **Early Access Preview** and **Private Preview**.
    - Reserved "The Vault" terminology for future paid digital products.
    - Updated administrative UI labels, site-settings defaults, and API response messages to reflect the new positioning.
    - Updated subscriber source tracking contexts to align with early access previews.

### 2026-05-14 17:40 -04:00

- **Admin UI Reorganization**: Decoupled the Community Section from the Exclusive Offer settings on the Public Site settings page. 
    - **Section 9** is now dedicated to the Exclusive Track Offer (Setup, Delivery, Assets).
    - **Section 10** is now a standalone Community Section for the Command Center promo.
    - Renumbered subsequent sections (Tracking, Release Page, Social Links) to maintain a consistent numbered sequence (11-13).

### 2026-05-14 17:10 -04:00

- **The Vault Preview Strategy**: Repositioned the public `/exclusives` page as a Vault Preview capture page for the upcoming Vault EP bundle.
- **Copy & Design Overhaul**: Integrated a new "Full Vault Teaser" section highlighting off-platform tracks, WAV files, lyric booklets, and cyberpunk/glitch covers without giving away the full paid product.
- **Dynamic Configuration**: Updated the admin Site Settings defaults to support "Vault Preview List" language and modified the "Signup / Notify Me" mode to function seamlessly without requiring a hardcoded track file or private link.
- **Subscriber Attribution Tracking**: Preserved robust UTM and source tracking. Signups captured via the new Vault copy correctly attribute `sourceOfferMode`, `sourceOfferName`, and `sourceSignupContext` to the Vault list.

### 2026-05-14 17:00 -04:00

- **Final Polish & Type Safety**:
    - Resolved TypeScript import issues in the Commissions admin dashboard.
    - Hardened Next.js 15 route compatibility for all new dynamic pages.
    - Verified full production build and type-check (`tsc --noEmit`) success.
    - Synchronized `CommissionRequestRecord` type definitions with the Prisma schema.

### 2026-05-14 16:55 -04:00

- **Commission Management System**: Launched a comprehensive fan request workflow for hooks, verses, custom songs, and features.
- **Public Commissions Hub**: Created a high-fidelity `/commissions` page with service descriptions, starter pricing, and a secure request form.
- **Attribution & Metadata**: Integrated standard UTM/attribution capture into commission requests, ensuring every lead tracks its source, landing page, and referrer.
- **Protected Admin Dashboard**: Built a centralized management view at `/admin/commissions` for reviewing, quoting, and tracking the status of each request.
- **Admin Workflow Improvements**:
    - Replaced the generic "Overview" landing page with a direct redirect to the Releases dashboard.
    - Simplified the admin navigation by removing the Overview link and updating the brand logo to point to the primary workspace.
- **System Compatibility**:
    - Expanded the Database Snapshot and Restore engines to include the new `CommissionRequest` model.
    - Updated all core authentication and middleware redirects to ensure a seamless landing on the new primary dashboard.
- **Build & Prerender Stability**: Hardened several admin and public pages with `force-dynamic` markers to prevent build-time database connection errors during static generation.

### 2026-05-14 01:09 -04:00

- **One-Click Restore Engine**: Built a production-to-production restoration pipeline that allows the owner to restore the entire database from a Google Drive snapshot with one click.
- **In-Memory Decryption**: The restore process downloads, decrypts (AES-256-GCM), and decompresses (Gzip) snapshots entirely in memory to bypass Vercel's read-only filesystem constraints.
- **Smart Record Merging**: Implemented composite-key aware upserts for all tables, ensuring that relationships (like release-category assignments) are correctly updated without unique constraint violations.
- **Restore UI & Security**: Added a `BackupRestoreButton` with a backup selector dropdown and a modal confirmation. The engine explicitly skips `AdminUser` records to prevent overwriting current credentials during a restore.
- **Concurrency Guards**: Integrated checks to prevent restore operations from starting while a backup is already in progress.

### 2026-05-13 18:00 -04:00

- **Release Intelligence Layer V1.3**: Implemented a release-level rollup of campaign data.
- **Promo Verdicts**: Added a new `ReleasePromoVerdict` controlled label set (`Untested`, `Testing`, `Winner`, `Promising`, `Needs New Creative`, `Paused`, `Retired`).
- **Strict Scaling Rule**: Unified the intelligence engine to only recommend **Scaling** (Verdict: Winner / Signal: Scale Winner) if the CPR is below **$0.50**.
- **Next Move Logic**: Added dynamic "Next Move" recommendations based on the release's verdict and best hooks/creatives (e.g., "Scale carefully around [best ad]", "Keep testing. [best hook] is showing the strongest signal").
- **Release Detail Panel**: Injected a new `ReleaseIntelligencePanel` via dynamic loading (`ssr: false`) to ensure zero hydration errors while surfacing verdicts and top signals directly in the release editor.
- **Bug Fix**: Cleaned up duplicate `activeAdCount` block-scoped variable declarations in `components/ads-batch-dashboard.tsx`.

### 2026-05-13 17:50 -04:00

- **Campaign Intelligence Layer V1.2**: Major upgrade to ad-set decision making and confidence scoring.
- Replaced vague decision labels with a controlled, action-oriented set: `Scale`, `Iterate`, `Pause`, `Retire`, `Retest Hook`, `Retest Visual`, `Retest Audience`, and `Needs More Data`.
- **Micro-Budget Scaling**: Transitioned from static spend thresholds to "Per-Ad Average" logic. The system now correctly identifies winners and losers for $10/day ad sets running 5-6 creatives.
- **CBO-Aware Scoring**: Confidence scoring now scales based on "Active Ads" (spend >= $1). This prevents ads ignored by Meta's budget optimization from diluting the batch's confidence score.
- **Dynamic Recommendations**: Each decision now generates a specific, context-aware "Next Test" recommendation (e.g., "Keep visual, test sharper hook").
- **Confidence Calibration**: Spend threshold for High Confidence tuned to $30 (matching a 3-day optimization window at $10/day), with graduated warnings for "too thin" or "directional" data.
- **Archive Preparation**: Added database schema support for "Reviewed Readouts" to lock historical decisions as permanent source-of-truth.

### 2026-05-13 14:45 -04:00

- Reworked Attribution matrix statuses so Meta CSV rows without exported URL parameters show as normal `META SNAPSHOT` records instead of alarming `MISSING UTM` badges.
- Added Attribution matrix ad-name fallback matching so Meta snapshots can connect to first-party `/links` rows when the Meta export omits URL params but ad names align with `utm_content`.
- Updated Attribution guidance copy to explain Meta CSV limitations and first-party matching without implying the tracking setup is broken.

### 2026-05-13 14:31 -04:00

- Improved the Ad Lab Creative Leaderboard `Result Type` column by replacing long raw Meta conversion identifiers with compact readable badges such as `SOC`, `LPV`, `LINK`, and `CONV`.
- Preserved full Meta result details in hover tooltips while keeping the leaderboard scannable.

### 2026-05-13 14:23 -04:00

- Fixed Copy Lab variant grouping consistency by replacing exact hook/caption matching with scoped copy-idea matching inside release, hook type, and song section groups.
- Copy Lab now collapses content execution variants even when tiny typo, punctuation, or caption drift exists, while still keeping unrelated hook ideas separate.

### 2026-05-13 13:56 -04:00

- Fixed Copy Lab variant grouping so same hook/caption/release/hook-type/song-section ideas collapse consistently even when content type and hidden creative notes differ.
- Strengthened Copy Lab idea matching by normalizing punctuation, invisible characters, casing, and emoji-like separators before grouping variants.

### 2026-05-13 13:43 -04:00

- Improved Ad Lab `/links` follow-through matching for Meta exports that omit URL parameter columns by falling back from explicit CSV UTMs to normalized `Ad name` versus first-party `utm_content`.
- Updated Ad Lab attribution confidence logic so it counts explicit UTMs or matched first-party content values, avoiding misleading incomplete-UTM warnings when live Attribution data already contains matching `/links` traffic.

### 2026-05-13 13:17 -04:00

- Fixed the Ad Lab Creative Leaderboard `Result Type` column so long Meta conversion identifiers wrap inside a constrained cell instead of overlapping Link Clicks, Landing Views, and LPV columns.

### 2026-05-13 00:47 -04:00

- Fixed Attribution UTM displays so long `source`, `campaign`, and `content` strings wrap in both the Breakdown by UTM card and daily UTM detail table instead of being cut off.

### 2026-05-13 00:33 -04:00

- Enhanced Copy Lab grouping with automatic content-variant detection: duplicate copy ideas that only differ by content type now render as one variant row with clickable content-type pills.
- Kept Content Type view separated by design while collapsing variants in Release, Hook Type, Song Section, and Flat views.

### 2026-05-12 23:53 -04:00

- Improved Copy Lab library view readability with higher-contrast active grouping controls, clearer inactive pill states, and more scannable grouped-view helper text.

### 2026-05-12 23:07 -04:00

- Upgraded Ad Lab batch pages with a computed Campaign Readout that derives release, campaign, date range, spend, top/worst creative, best/worst hook, best content type, quality ratings, main lesson, next test, and decision from imported Meta data plus Copy Lab and `/links` follow-through.
- Added an Attribution Confidence Score with high, medium, and low confidence warnings so weak spend/click/view samples are treated as directional instead of decisive.
- Reframed saved campaign learning fields as optional human context instead of the primary decision layer.

### 2026-05-12 22:27 -04:00

- Added grouped Copy Lab library views so copy entries can be organized by release, hook type, content type, song section, or a flat recently-updated list.
- Made release grouping the default Copy Lab view and rendered groups as collapsible panels to reduce endless scrolling as the copy bank grows.

### 2026-05-12 20:20 -04:00

- Tightened the Attribution Dashboard status badges so first-party tracking rows render as one compact, non-wrapping pill instead of splitting into stacked half-buttons.

### 2026-05-12 20:04 -04:00

- Updated the Attribution Dashboard UTM Creative Matrix status badges so first-party-only rows now read as active first-party tracking instead of looking disabled.
- Adjusted the Campaign UTM breakdown card so long UTM strings wrap over multiple lines with the count pill aligned at the top-right of each item.

### 2026-05-12 19:53 -04:00

- Updated the public Appears On music cards so each filled platform URL renders as its own rounded button beside the track title.
- Removed the single-card primary-link behavior that made the Appears On item only open the first available platform link.

### 2026-05-12 19:41 -04:00

- Removed the standalone Roadmap link from the main admin navigation and admin overview page.
- Left the protected `/admin/releases/roadmap` route intact and kept nested roadmap pages under the Releases nav state so the roadmap remains accessible through the Releases workflow.

### 2026-05-12 19:32 -04:00

- Renamed the protected admin performance page to `/admin/attribution` and updated the admin navigation, overview cards, and internal links to use Attribution.
- Renamed the protected admin Meta CSV workspace to `/admin/ad-lab` and updated user-facing labels, import/detail links, and release detail cross-links to use Ad Lab.
- Added protected-admin route redirects so older saved admin URLs land on the new Attribution and Ad Lab routes instead of dead-ending.
- Kept Prisma models and backend API routes unchanged, including `AnalyticsEvent`, `AdImportBatch`, and `/api/analytics/track`, so the public `/links` tracking pipeline remains stable.

### 2026-05-12 16:37 -04:00

- Upgraded the existing `/admin/attribution` page into Links Attribution v2 / Attribution Dashboard instead of adding another attribution route.
- Added Meta landing page view handoff metrics, first-party tracking coverage, UTM coverage, LPV-to-stream intent, and a UTM creative matrix that compares Meta rows against `/links` views and streaming outbound clicks.
- Hardened attribution grouping so ads without UTM values stay separated by ad name instead of collapsing into one missing-UTM row.

### 2026-05-12 16:24 -04:00

- Cleaned up Ad Lab v2 labels and empty-value fallbacks that displayed mojibake arrow and dash characters.
- Replaced the LPV labels with plain `Click to LPV` wording and normalized empty metric values to `N/A` for cleaner dashboard readability.
- Kept Meta CSV parsing compatible with real em dash/en dash empty tokens by using escaped Unicode values instead of raw non-ASCII characters in code.

### 2026-05-12 13:52 -04:00

- Added Ad Lab v2 fields for the newer Meta export set: frequency, CPM, result indicator, all-click metrics, landing page views, cost per landing page view, Facebook likes, 2-second plays, cost per 3-second play, and related video cost fields.
- Upgraded the Meta CSV importer to map the delivery, engagement, performance/clicks, and video engagement export labels into the new decision metrics.
- Expanded the Ad Lab batch dashboard with landing-page handoff, cost-per-landing-view, effective frequency, CPM, 100% hold rate, result type, and a compact decision-read section.
- Updated release-level Ad Lab summaries so saved campaign learning drafts can include landing-page view quality alongside spend, clicks, results, CPR, CTR, and CPC.

### 2026-05-12 13:23 -04:00

- Reviewed the latest Meta CSV export set: delivery, engagement, performance/clicks, and video engagement.
- Confirmed the performance/clicks export now includes populated `StreamingOutboundClick` results and `Cost per results`, which the importer maps into Ad Lab campaign results/CPR.
- Hardened the Meta CSV importer for Meta's newer normalized column names: `CPC (cost per link click) (USD)` now maps to CPC, and `Cost per ThruPlay (USD)` now maps to Cost per ThruPlay.
- Updated the Ad Lab CSV smoke fixture to cover the exact newer Meta export labels so future parser changes do not regress these fields.
- Deferred deeper schema expansion for fields like frequency, CPM, landing page views, all-click metrics, and result indicator because those require a database migration and should be handled as a focused Ad Lab v2 pass.

### 2026-05-12 13:00 -04:00

- Hardened the Vercel install step after the May 2026 npm supply-chain incident by switching from `npm install` to `npm ci --ignore-scripts`.
- This keeps production installs lockfile-enforced and blocks dependency lifecycle scripts during install while leaving the explicit Prisma/Next build steps intact.

### 2026-05-10 15:52 -04:00

- Confirmed Meta Ads exports can contain genuinely blank `Results` and `Cost per results` values even when spend, reach, impressions, link clicks, and landing page views are populated.
- Hardened the Meta CSV importer so the plural `Cost per results` header maps to the internal `cost_per_result` field when future exports include a value.

### 2026-05-10 00:29 -04:00

- Simplified the admin release roadmap list view by removing the generated `title x title` monthly headline.
- Made each month's clickable release pills the primary release display while preserving monthly dates, progress, and stage status pills.

### 2026-05-09 22:39 -04:00

- Updated `/links` Meta Pixel outbound streaming tracking so both the custom `StreamingOutboundClick` event and the standard `Lead` event include `content_category: streaming_outbound_click`.
- This makes Meta custom-conversion rules based on either event name or event parameter match the same streaming-intent action.

### 2026-05-09 21:31 -04:00

- Added an Attribution Dashboard to `/admin/attribution` so a selected release can be evaluated from one view across Meta CSV spend/clicks, first-party `/links` views, and tracked streaming outbound clicks.
- Added release-level funnel cards, campaign winner cards, problem-signal watchlist, recommended next-move guidance, and a recent 14-day link-hub trend table.
- Preserved the original detailed `/links` analytics tables underneath the command dashboard for country, source, link, and UTM drill-downs.

### 2026-05-09 19:28 -04:00

- Moved the Meta Pixel base snippet into the root document `<head>` so Meta's event setup scanner can detect it on `/links`.
- Removed the duplicate public-layout body placement and kept a runtime guard so the Pixel does not execute on `/admin` routes.

### 2026-05-09 19:08 -04:00

- Added server-side Meta Conversions API forwarding from `/api/analytics/track` for `/links` `ViewContent` and streaming-platform `Lead` events.
- Added browser/server Meta `eventID` deduplication so Pixel and Conversions API events can be matched instead of double-counted.
- Limited Meta streaming conversion events to Spotify, Apple Music, YouTube Music, and YouTube video buttons while keeping first-party `/links` analytics on all tracked CTA clicks.
- Documented the Meta CAPI environment variables without committing any secret token values.

### 2026-05-09 18:48 -04:00

- Changed the public Meta Pixel base snippet from a client-only `next/script` injection to server-rendered script markup so Meta's event setup and diagnostics tools can detect the Pixel earlier on public pages.
- Kept Meta Pixel limited to the public layout while preserving the existing `ViewContent`, `StreamingOutboundClick`, and `Lead` event flow on `/links`.

### 2026-05-09 18:32 -04:00

- Added a Meta standard `Lead` event alongside the existing `StreamingOutboundClick` custom event for `/links` outbound platform taps.
- Scoped the `Lead` event parameters to `content_category: streaming_outbound_click` with release, platform, target URL, and UTM context so Meta custom conversions can use a reliable standard event while preserving the custom event signal.

### 2026-05-09 17:43 -04:00

- Updated the public `/links` analytics bridge so Meta Pixel fires the standard `ViewContent` event when the selected release link hub loads.
- Added a `StreamingOutboundClick` custom Meta Pixel event for Spotify, Apple Music, YouTube Music, YouTube video, and other tracked `/links` CTA clicks.
- Passed release id/title and UTM context into Meta Pixel event parameters so Meta Events Manager can attribute link-hub visits and outbound streaming intent more cleanly.

### 2026-05-06 09:55 -04:00

Supabase RLS Security Baseline
Overview

Supabase flagged several tables with the warning:

RLS Disabled in Public

This means the affected tables are located in the public schema, which is exposed through Supabase’s PostgREST/Data API, but Row Level Security was not enabled.

Row Level Security, or RLS, controls which rows users can access through Supabase client roles like anon and authenticated. Without RLS, public-facing roles may be able to access more data than intended depending on table grants.

Access Model

The project uses three access categories:

Category	Rule	Examples
Public website data	RLS enabled + public SELECT policy	Releases, streaming links, categories
Private/admin data	RLS enabled + no public policies	Tasks, lyrics, copy entries, ad imports
Sensitive data	RLS enabled + no public policies	Subscribers, auth sessions, admin users
Public Read Tables

These tables are safe to expose as read-only data because the public website needs them:

Release
ReleaseCategory
ReleaseCategoryAssignment
ReleaseStreamingLink
SiteSettings
AppearsOn

Each public read table should have:

alter table public."<TableName>" enable row level security;

create policy "Anyone can read <table description>"
on public."<TableName>"
for select
to anon, authenticated
using (true);

No public INSERT, UPDATE, or DELETE policies should be created for these tables.

Private/Admin Tables

These tables should have RLS enabled but should not have public policies:

LyricProject
LyricLine
ReleaseTask
AdminUser
EmailCampaign
EmailSendLog
Subscriber
AnalyticsEvent
AuthSession
PublicRateLimit
BackupRun
OperationalHealthIssue
CopyEntry
CommissionRequest
short_links
AdImportBatch
AdCampaignLearning
AdCreativeReport
AdCreativeCopyLink

These tables should only be accessed through protected server-side admin routes using the Supabase service role key.

The service role key must never be exposed in frontend/browser code.

Baseline SQL
-- Public read tables
alter table public."Release" enable row level security;
alter table public."ReleaseCategory" enable row level security;
alter table public."ReleaseCategoryAssignment" enable row level security;
alter table public."ReleaseStreamingLink" enable row level security;
alter table public."SiteSettings" enable row level security;
alter table public."AppearsOn" enable row level security;

create policy "Anyone can read releases"
on public."Release"
for select
to anon, authenticated
using (true);

create policy "Anyone can read release categories"
on public."ReleaseCategory"
for select
to anon, authenticated
using (true);

create policy "Anyone can read release category assignments"
on public."ReleaseCategoryAssignment"
for select
to anon, authenticated
using (true);

create policy "Anyone can read release streaming links"
on public."ReleaseStreamingLink"
for select
to anon, authenticated
using (true);

create policy "Anyone can read site settings"
on public."SiteSettings"
for select
to anon, authenticated
using (true);

create policy "Anyone can read appears on releases"
on public."AppearsOn"
for select
to anon, authenticated
using (true);

-- Private/admin/sensitive tables
alter table public."LyricProject" enable row level security;
alter table public."LyricLine" enable row level security;
alter table public."ReleaseTask" enable row level security;
alter table public."AdminUser" enable row level security;
alter table public."EmailCampaign" enable row level security;
alter table public."EmailSendLog" enable row level security;
alter table public."Subscriber" enable row level security;
alter table public."AnalyticsEvent" enable row level security;
alter table public."AuthSession" enable row level security;
alter table public."PublicRateLimit" enable row level security;
alter table public."BackupRun" enable row level security;
alter table public."CopyEntry" enable row level security;
alter table public."CommissionRequest" enable row level security;
alter table public."short_links" enable row level security;
alter table public."AdImportBatch" enable row level security;
alter table public."AdCampaignLearning" enable row level security;
alter table public."AdCreativeReport" enable row level security;
alter table public."AdCreativeCopyLink" enable row level security;

Latest patch file:

scripts/supabase-rls-v1.1.sql
Validation Checklist

After applying RLS changes:

[ ] Supabase Security Advisor no longer reports "RLS Disabled in Public" for these tables
[ ] Public pages still load releases, categories, site settings, streaming links, and Appears On data
[ ] Anonymous users cannot insert, update, or delete public website data
[ ] Anonymous users cannot read admin/private tables
[ ] Subscriber emails are not readable from the public client
[ ] Admin dashboard still works through protected server-side routes
[ ] Supabase service role key is only used server-side

### 2026-05-31 23:35 -04:00

- Implemented Copy Lab Legacy Duplicate Archive System v1.
- Updated database schemas (both SQLite and PostgreSQL) to support soft archiving via `archivedAt` and `archiveReason` fields.
- Implemented dedicated Archive Copy and Unarchive Copy actions in the Copy Detail editor.
- Integrated the Archive State filter (Active Only, Archived Only, Show All) into the Copy Lab list.
- Displayed styled `Archived` and `Legacy Duplicate` badges on copy row lists and prefixed linked archived copies with `[Archived]` in dropdown selections.
- Developed the `scripts/archive-duplicates.ts` cleanup script to verify and archive verified duplicate families for Mad Bunny, leaving canonical copies active.

### 2026-05-31 23:25 -04:00

- Implemented Copy Lab vs Ad Lab Linkage Consistency Pass to resolve the unlinked status discrepancy.
- Integrated the unified chronological carryover resolver `resolveEffectiveCopyLinksForRelease` in-memory in a read-only manner (no database writes) grouped strictly by release context to isolate copy linkages.
- Expanded Copy Lab filter controls to: All, Linked (Direct + Carried), Direct Link, Carried Link, and Unused.
- Added styled inline badges ("Direct Link", "Carried Link", and "Unused") on copy list rows, and color-coded variant set pills (emerald for direct, gold for carried, gray for unused) for visual clarity.

### 2026-05-31 23:05 -04:00

- Implemented Copy Lab Release Filter and Focused Release View v1.
- Added a `releaseId` query parameter that propagates and filters copy entries across Release, Copy Angle, and Flat view modes.
- Created `CopyLabFilters` client-side component containing a Release Context dropdown and a Linkage Status filter (All, Linked, Unlinked).
- Handled invalid/missing `releaseId` query parameter safely, falling back to showing all release groups.
- Designed a premium, gold-bordered Focused Release Header when a release filter is active, displaying title, copy count, unique copy angles count, an "Open Release" link, a "New Copy for this Release" button, and a "Clear Filter" button.
- Cleaned up copy row list layouts (`CopyRow` and `CopyVariantRow`) by de-emphasizing legacy metadata (Content Type, Song Section) inline as tiny muted pills.
- Switched single-release view in `groupBy=release` mode to render as a focused panel rather than a collapsible accordion.

### 2026-05-21 16:45 -04:00

- Implemented Ad Lab Batch Rename Support to allow operators to clean up human-readable batch names (e.g. metadata correction) after import without mutating imported CSV metrics, release associations, or campaign learnings.
- Added a PATCH handler `/api/ads/batches/[batchId]` for authenticated admins to perform trim, empty name, and length validation.
- Updated the Ad Lab batch dashboard with a pencil/edit button and a styled Overlay Modal for renaming.
- Verified renamed batch names propagate dynamically across all interfaces, including Ad Lab batch details, import history, Release Detail Campaign History, and Ad Performance Timeline snapshot headers.

### 2026-05-14 02:11 -04:00

- Added a "Signup / Notify Me" capture mode to the public `/exclusives` flow.
- The new mode allows the signup form to appear without requiring a finalized lead magnet (no uploaded file or private external URL).
- Refined the signup success experience for Notify mode: it now displays "Your exclusive track is on its way." instead of the download-specific message.
- Added Subscriber Source Tracking to capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer`, and `landingPage` upon signup.
- Updated the Admin Command Center Audience list to display the acquisition campaign and offer context.

### 2026-05-06 02:07 -04:00

- Added a visually hidden `bot_test_field` honeypot to the public exclusives capture form.
- Updated `/api/exclusive/claim` to silently return a fake success response when the honeypot is filled, without creating a subscriber, sending email, or consuming rate-limit buckets.
- Added UTM/click-id passthrough on `/links` outbound streaming buttons so `utm_*`, `fbclid`, `gclid`, and `msclkid` values remain attached when visitors leave for Spotify, Apple Music, YouTube Music, or YouTube.

### 2026-05-01 17:48 -04:00

- Prepared a public-site performance patch for the image-heavy pages.
- Removed `unoptimized` from public `next/image` usage so Next can generate optimized image variants.
- Added Vercel Blob host allowlisting, AVIF/WebP output formats, and a one-day minimum optimized-image cache TTL in `next.config.mjs`.
- Added cache-control headers, `ETag`, `Last-Modified`, and `304 Not Modified` support to public asset responses while keeping private assets on `private, no-store`.
- Verified the asset cache path locally with a `200` first request and `304` repeat request using `If-None-Match`.

### 2026-05-01 16:50 -04:00

- Updated release-level Ad Lab summaries to correctly handle summarized Meta CSV exports without double-counting overlapping batches.
- Added smart batch selection logic: prefers Release-to-Date or Full Campaign exports, combines non-overlapping fixed-period batches, and falls back to the most recent snapshot when ranges overlap.
- Added Best Ad, Worst Ad, Best Hook, and Worst Hook identification to the release-level Ad Lab Performance summary using CPR-based ranking with minimum spend and result thresholds.
- Added a "Generate Draft Learning" button to the Campaign Learning section that pre-fills Campaign Summary, What Worked, What Failed, Next Test, and Decision fields from the current Ad Lab Performance snapshot.
- Draft learnings include source label, reporting date range, attribution setting, and key metrics; they do not autosave and require manual review.
- Added an Instant Unlock experience to the public `/exclusives` capture flow so visitors can access an external private link immediately after submitting their name and email.
- Added admin Unlock Experience controls with two modes: Instant Unlock (default) and Email Only, plus an "Also send link by email" checkbox for hybrid delivery.
- Added admin fields for Private External URL, Instant Unlock Button Label, Email Subject, and Email Body to the Exclusive Track Offer settings panel.
- Added strict validation that prevents saving site settings when email delivery is enabled but the email subject or body is blank.
- Updated the public exclusive offer availability logic to accept a Private External URL as a valid unlock mechanism alongside uploaded track files.
- Updated the `/api/exclusive/claim` endpoint to support transactional email delivery via `sendCampaignEmail` with dynamically generated unsubscribe URLs for Resend compliance.
- Updated the public exclusive signup form to conditionally render an external link CTA button, a legacy file download button, or a check-your-inbox message depending on the configured unlock experience.
- Centered the exclusive track title and badge text in the public `/exclusives` preview card.

### 2026-05-01 10:00 -04:00

- Added the Appears On feature for managing music collaborations and features.
- Added the `AppearsOn` Prisma model to both SQLite and Postgres schemas with title, artists, cover art URL, streaming links, publish toggle, and sort order.
- Added an Odesli (Songlink) API integration under `lib/server/odesli.ts` that auto-resolves metadata and cover art from a pasted Spotify URL.
- Added admin create/edit pages under `/admin/appears-on` with a paste-and-resolve workflow for Spotify URLs and manual input fields for Apple Music, YouTube Music, and YouTube links.
- Integrated Appears On management into the Public Site admin page (`/admin/site`) alongside release categories, rather than as a standalone admin navigation item.
- Added a Releases/Appears On toggle pill on the public `/music` page so visitors can switch between original releases and collaboration entries.
- Added the `PublicAppearsOnLibrary` component for rendering published collaboration cards with cover art, artists, and streaming-platform links.
- Fixed public site footer positioning by converting the page shell to a flex column layout with `flex-grow` on the main content area so the footer always sits at the bottom of the viewport.
- Updated `scripts/run-prisma.mjs` to automatically detect Vercel-provided Postgres environment variables (`POSTGRES_PRISMA_URL`, `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING`) when `DATABASE_URL` or `DIRECT_URL` are not explicitly set.
- Added `directUrl` to `prisma/schema.postgres.prisma` so `db:push` bypasses connection pooling during schema migrations on Vercel.
- Updated `build:vercel` to run `db:push:postgres` before `db:generate:postgres` and `next build` so new schema changes are applied to production Postgres automatically during deployment.
- Removed accidentally committed `test.js` scratch file and added it to `.gitignore`.

### 2026-04-30 20:27 -04:00

- Added snapshot-aware Ad Lab batch metadata: `exportedAt`, `attributionSetting`, and `batchType`.
- Defaulted new Meta imports to `Rolling Snapshot` with the current attribution setting of `7-day click, 1-day view, 1-day engagement`.
- Updated `/admin/ad-lab/import`, `/admin/ad-lab`, and `/admin/ad-lab/[batchId]` to display batch type, export time, attribution setting, and reporting window.
- Added rolling-snapshot helper copy warning that overlapping Meta snapshots should not be summed together.
- Added comparison helper logic that labels overlapping ranges as Snapshot Comparison and only permits combined totals for non-overlapping Fixed Period batches.

### 2026-04-30 19:54 -04:00

- Added safe Ad Lab batch deletion from both `/admin/ad-lab` import history and `/admin/ad-lab/[batchId]`.
- Batch deletion requires typing `DELETE` and removes only the selected import batch, its creative rows, row-level Copy Lab links, and campaign learnings.
- Added a route-specific not-found state for deleted/missing ad batches.
- Added Copy Lab link carryover so new imports for the same release auto-link matching normalized ad names from the most recent previous batch.

### 2026-04-30 19:38 -04:00

- Fixed Ad Lab Meta CSV merge logic so imported metric-view files merge by normalized `adName + reportingStart + reportingEnd`, no longer by `adSetName`.
- Treats `adSetName` as an enrichment field, keeping the first non-empty value and logging conflicts instead of creating duplicate ad rows.
- Added source-aware, non-additive merge behavior so delivery, engagement, and video CSV views fill their trusted metric groups without doubling spend, impressions, reach, results, clicks, or video metrics.
- Added `npm run smoke:ads-merge` as a regression check for the scenario where only one uploaded Meta CSV contains `Ad set name`.

### 2026-04-30 19:05 -04:00

- Added Ad Lab v1 under `/admin/ad-lab` with CSV-first Meta report imports, import history, release filtering, and batch dashboards.
- Added normalized Prisma tables for ad import batches, creative report rows, ad-to-Copy-Lab links, and campaign learnings.
- Added Meta CSV parsing for common report columns, safe number/date parsing, multi-file row merging, and graceful missing-column handling.
- Added creative leaderboards, rule-based performance signals, strategy breakdowns by Hook Type, Content Type, Song Section, and combo, plus optional `/links` UTM follow-through matching.
- Added campaign learning save/reload support and surfaced the latest release-specific ad learning on release detail pages.
- Updated backups and DB snapshot scripts so Ad Lab data is included in exports/imports.

### 2026-04-30 15:01 -04:00

- Expanded Copy Lab for future Ad Lab tagging with `hookType`, `contentType`, `songSection`, and `creativeNotes` fields in Prisma.
- Kept the legacy Copy Lab `type` column as a compatibility fallback while moving the app UI to the clearer Hook Type label.
- Added Creative Strategy controls to Copy Lab create/edit flows and a Strategy Summary sidebar on copy detail pages.
- Updated Copy Lab list and release-linked copy cards to show Hook Type plus lightweight strategy tags.
- Added and applied the local SQLite migration `20260430143000_copy_strategy_fields`.

### 2026-04-30 14:08 -04:00

- Updated Copy Lab hook types to the focused set: Discovery Shock, Identity Callout, and Proof of Skill.
- Mapped legacy saved copy type values into the new hook-type set so older copy entries continue to load and edit safely.
- Updated Copy Lab creation language from copy angle/neutral copy to hook type/reusable standalone copy.

### 2026-04-30 13:24 -04:00

- Added tag-based server-side caching for public site settings, published releases, release categories, release-detail lookups, related releases, link-page release selection, and exclusive offer reads.
- Added explicit public cache invalidation when admin saves site settings, exclusive offer settings, releases, release pin/status edits, release deletes, or music categories.
- Kept public pages dynamic so admin changes still appear after cache invalidation instead of requiring a server restart.
- Verified warm dev-server route times dropped to roughly `70-200ms` in Next logs after initial dev compilation.

### 2026-04-30 08:30 -04:00

- Removed the admin Video Lab feature surface, including the nav link, admin dashboard card, `/admin/video-lab` route, and legacy `/admin/lyric-lab` redirect.
- Removed Video Lab upload, trim, transcription, project, background, and export API handlers plus Remotion, FFmpeg, Whisper, waveform, and video-rendering runtime code.
- Removed the release-detail Generated Clips section so release pages now show active release planning and Copy Lab linking only.
- Pruned Video Lab dependencies and setup commands from package metadata, Tailwind scanning, and active README setup docs while leaving legacy Prisma tables intact for a future reversible cleanup migration.

### 2026-04-30 02:09 -04:00

- Enabled Google Drive offsite backups in production through personal-user OAuth so encrypted backup artifacts upload against the owner's Drive quota instead of service-account storage.
- Stored the OAuth backup env vars in Vercel as sensitive production values and kept the local OAuth callback output out of source control.
- Verified the protected production backup route uploads both database snapshots and asset manifests to Vercel Blob and Google Drive.
- Documented the active daily backup schedule as 09:00 UTC, currently 5:00 AM America/New_York during daylight saving time.

### 2026-04-30 01:23 -04:00

- Switched the Google Drive backup adapter to support personal-user OAuth refresh-token auth so offsite backups can upload against the owner's Drive quota.
- Kept the existing service-account path as an explicit `GOOGLE_DRIVE_AUTH_MODE=service_account` fallback for future Shared Drive or delegated setups.
- Added `npm run setup:drive-oauth` to generate a Google authorization URL, capture the local callback, and exchange the code for a refresh token.
- Updated `.env.example` and README backup documentation with the OAuth env vars and setup flow.

### 2026-04-30 00:18 -04:00

- Located the Google Drive `command center` folder created for offsite backups and stored its folder ID in Vercel as `GOOGLE_DRIVE_BACKUP_FOLDER_ID`.
- Confirmed `CRON_SECRET`, `BACKUP_ENCRYPTION_SECRET`, `GOOGLE_DRIVE_BACKUP_ENABLED`, and `GOOGLE_DRIVE_BACKUP_FOLDER_ID` are present as sensitive production Vercel env vars.
- Kept Google Drive offsite uploads disabled until `GOOGLE_DRIVE_CLIENT_EMAIL` and `GOOGLE_DRIVE_PRIVATE_KEY` are added and the Drive folder is shared with that service account.

### 2026-04-29 22:40 -04:00

- Added an automated backup system with a protected `/api/cron/backups` route and a daily Vercel Cron schedule.
- Added a `BackupRun` database model to track backup status, destinations, checksums, artifact sizes, record counts, and failure messages.
- Added compressed database snapshot generation and compressed asset-manifest generation, stored under private Vercel Blob backup paths.
- Added backup artifact encryption before upload because the current Vercel Blob store is public-access and must not receive raw database snapshots.
- Added optional Google Drive offsite upload support for encrypted backup artifacts through service-account credentials and `GOOGLE_DRIVE_BACKUP_FOLDER_ID`.
- Documented the required Google Drive `command center` folder setup, including the current connector limitation that the folder must be created/shared manually before offsite uploads are enabled.

### 2026-04-29 14:14 -04:00

- Added middleware-level burst protection for public `/api/exclusive/claim` and `/api/analytics/track` POST requests so obvious repeated traffic is rejected before reaching route handlers.
- Replaced the old in-memory exclusive signup limiter with a Prisma-backed `PublicRateLimit` table so exclusive track claims are durably throttled by both IP address and normalized email address across production server instances.
- Added shared email normalization and validation for public exclusive signups and admin subscriber CRUD, including length, whitespace, domain, and repeated-dot checks beyond the browser `type=email` guard.
- Applied the local SQLite migration and verified the updated SQLite and Postgres Prisma clients generate cleanly.

### 2026-04-29 13:53 -04:00

- Rotated the production `AUTH_SECRET`, re-encrypted the existing admin TOTP secret against the new auth secret, and cleared active production auth sessions so old session cookies are invalidated.
- Converted application-owned server-side production Vercel environment variables to `sensitive` where safe, including admin auth, production database alias, email configuration, asset-driver configuration, and Resend runtime key entries.
- Confirmed provider-managed Vercel Blob/Supabase/Postgres integration variables remain encrypted and should be rotated from their provider dashboards rather than manually overwritten in Vercel.
- Attempted Resend API-key rotation through the official API; the current runtime key is intentionally send-only, so creating/revoking replacement keys must be completed in the Resend dashboard with a key-management-capable account session.
- Re-ran a git-history secret scan and found no committed Resend API keys, Vercel Blob tokens, Postgres URLs, or the known plaintext admin password marker outside documentation/examples.
- Redeployed production and smoke-tested public pages, admin redirect protection, login-page availability, and invalid-login rejection after the rotation.

### 2026-04-29 01:02 -04:00

- Fixed production admin login by replacing the malformed Vercel `ADMIN_PASSWORD_HASH` value that had copied local escaped dollar signs literally from `.env.local`.
- Verified the production username/password step now redirects to `/admin/2fa` on both `vvviruz.com` and the Vercel app URL.
- Updated production `PUBLIC_SITE_URL` and `NEXT_PUBLIC_SITE_URL` to the canonical custom domain `https://vvviruz.com`.

### 2026-04-29 00:04 -04:00

- Configured Resend production email settings in Vercel with `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `EMAIL_FROM`, and `ADMIN_TEST_EMAIL`.
- Set the production sender identity to `vvviruz <inquiry@vvviruz.com>` and admin test recipient to `inquiry@vvviruz.com`.
- Verified the pulled Vercel production environment contains the required email variables without exposing secret values.

### 2026-04-28 23:22 -04:00

- Added repeatable production support scripts for exporting the local SQLite data snapshot, importing that snapshot into a Postgres-backed Prisma client, and uploading local media assets to Vercel Blob.
- Updated the asset API route so existing `/api/assets/...` references can resolve from Blob in production when local disk storage is unavailable.
- Updated admin asset listing helpers so site icons and exclusive offer assets can be listed from Blob when `ASSET_STORAGE_DRIVER=vercel-blob`.
- Verified Vercel production env has Postgres, Blob, admin auth, and public-site URL settings populated; Resend-specific email secrets still need to be added before campaign sending is production-ready.
- Pushed the current local data snapshot into production Postgres, including the admin identity for existing TOTP continuity but no active local sessions, and uploaded local media assets to Blob: 12 site icons, 28 covers, 2 backgrounds, 18 audio uploads, and 1 export.

### 2026-04-28 22:39 -04:00

- Created and locally linked the Vercel project `vvviruzcommandcenter-v2` under the `akolly-koudouvos-projects` scope.
- Confirmed the linked Vercel project ID is `prj_2r2wj9cuTQCI2TbVwCDfynMBV18E`.
- Vercel CLI added `.vercel` to `.gitignore`; GitHub auto-linking still requires adding a Vercel Login Connection to the GitHub account.

### 2026-04-28 22:05 -04:00

- Added a production readiness checklist to the README covering Vercel environment variables, Postgres, Vercel Blob, Prisma production schema setup, admin credential security, MFA, email provider testing, public URL checks, and backups.
- Prepared the current working version for a GitHub push to `RegisNobel/vvviruzcommandcenter-v2`.

### 2026-04-28 21:48 -04:00

- Matched the public `/exclusives` exclusive-track reward section and Command Center section to the same max width for a cleaner stacked layout.
- Removed the `VVVIRUZ DETECTED` divider so the page transitions through spacing instead of a separate visual strip.

### 2026-04-28 21:06 -04:00

- Redesigned the public `/exclusives` page into a more cohesive landing experience with a lighter exclusive-track reward card, a branded `VVVIRUZ DETECTED` divider, and a wider Command Center section.
- Upgraded the Command Center benefit cards with numbered badges, visual markers, hover lift, border highlights, and subtle gold glow states.
- Added editable Public Site settings for the Command Center microcopy, CTA heading, CTA label, and helper text while preserving the existing exclusive signup/download flow.

### 2026-04-28 20:46 -04:00

- Simplified the public `/exclusives` community block by removing the body paragraph and Discord-open-note text.
- Centered the community headline, subheadline, and command-center CTA so the section reads like a tighter landing-page module.
- Removed the now-unused Community Body Copy and CTA Note controls from Public Site settings.

### 2026-04-28 17:54 -04:00

- Renamed the public exclusive-track nav destination to `/exclusives` while keeping `/exclusive` as a redirect for old links.
- Added a configurable vvviruz command center community section below the exclusive download flow, including editable Discord URL, badge, headline, CTA text, and benefit cards in Public Site settings.
- Added Prisma-backed release categories/projects so admin can group existing releases into collections like Multiversus, Switch Series, or Lover Boy EP, and public visitors can filter `/music` by those categories.
- Updated the public music search/filter flow so category membership participates in discovery without exposing admin-only release state.

### 2026-04-28 16:47 -04:00

- Added daily `/links` analytics drilldowns for `by country`, `source`, `by link`, and `utm`, matching the quick breakdown workflow from the reference screenshot.
- Moved exclusive track offer configuration out of Audience management and into Public Site management so public copy, images, links, tracking, and the exclusive offer live together.
- Added a local Windows junction from the old `lyriclab` path to `vvviruzcommandcenter` so Codex patch operations resolve correctly after the project rename.
- Right-aligned the public About page philosophy section.

### 2026-04-28 16:07 -04:00

- Added Postgres deployment support with `prisma/schema.postgres.prisma`, Postgres generate/push scripts, and a Vercel build command that generates Prisma from the Postgres schema.
- Added durable object-storage support through `ASSET_STORAGE_DRIVER=vercel-blob` and `@vercel/blob`, while preserving local disk storage for local runs.
- Added first-party `/links` analytics tracking for page views, outbound link conversions, CTR, unique visitors, platform breakdowns, referrers, and UTM/source data.
- Built the protected `/admin/attribution` dashboard and added an admin Site Settings control-map panel confirming public copy, images, links, and tracking are editable without code.

### 2026-04-24 22:25 -04:00

- Added collaborator display to public release surfaces so collabs can appear on homepage featured cards, music cards, release detail pages, links landing pages, and public music search.
- Made the admin release roadmap year-aware: `/admin/releases/roadmap` now defaults to the current year, while `?year=YYYY` can inspect another planned year without locking release dates.
- Added minimal Vercel deployment prep with `vercel.json`, `.vercelignore`, README environment notes, and a documented SQLite/local-media durability caveat for production Vercel hosting.

### 2026-04-24 21:38 -04:00

- Fixed the desktop homepage hero alignment so the left hero card and right featured-release card stack start and end on the same vertical edges again.
- Right-aligned the desktop featured-release badge to the featured column while preserving the mobile badge placement above the featured cards.
### 2026-04-24 21:27 -04:00

- Restored the desktop homepage hero badge layout so `Official Artist Hub` and the featured-release badge align across the two-column hero, while the featured badge remains directly above the cards on mobile.
- Added and applied a SQLite data-normalization migration for legacy text-based `releaseDate` values so newest-first public release sorting correctly puts Beast Mode ahead of older releases like Jeep.
- Updated public browser title templates to use the `vvviruz | Page Name` format across Home, Music, About, Links, Exclusive, release detail, and unsubscribe pages.

### 2026-04-24 21:10 -04:00

- Locked public release queries to newest-first sorting with undated releases pushed behind dated drops.
- Confirmed the homepage Latest Drops section pulls the three most recent published releases through the shared public release repository.
- Added a mobile-friendly search bar to `/music` and moved the homepage Featured Now badge directly above the featured release cards so its mobile placement is clearer.

### 2026-04-24 15:13 -04:00

- Started a mobile-first responsiveness pass across the public site and protected command center after confirming LAN access from a phone.
- Added global overflow safety rails, mobile-safe form sizing, horizontally scrollable nav rows, and wrapped panel headers to reduce narrow-screen layout collisions.
- Tuned public homepage cards, streaming buttons, About social tiles, Releases, Roadmap, Audience, and shared admin panels so phone layouts stack cleanly while desktop breakpoints remain intact.

### 2026-04-24 14:45 -04:00

- Enabled local-network testing from other devices by setting the Windows Wi-Fi profile to Private and adding an inbound firewall rule for TCP port 3000 limited to the local subnet.
- Documented local LAN testing access through the laptop LAN IP instead of localhost.
### 2026-04-24 14:33 -04:00

- Changed the Roadmap page to an at-a-glance list view inspired by the 2026 Songs reference image.
- Reframed first Wednesday as a target cadence instead of a locked schedule rule; release dates remain editable and flexible.
- Updated January from M1 to Maddive Immitastion (MI) with mixtape/EP notes and moved Beast Mode to April 8, 2026.
### 2026-04-24 14:23 -04:00

- Imported the image-provided 2026 release roadmap into the local database.
- Updated existing matching releases and created missing M1, MLTV 4, and MLTV EP records.
- Kept the first-Wednesday cadence for every 2026 month and cleared 2026 roadmap dates from releases not shown in the image.
### 2026-04-24 14:15 -04:00

- Converted the Roadmap page into a fixed 2026 monthly board with January through December slots.
- Anchored every roadmap month to the first Wednesday release cadence.
- Normalized existing dated 2026 releases in the local database to the first Wednesday of their scheduled month.
### 2026-04-24 13:51 -04:00

- Added a protected `/admin/releases/roadmap` view for scanning the next 12 unfinished releases by upcoming date.
- Reused existing release stage, blocker, progress, task, Video Lab, and Copy Lab data instead of adding a parallel planning model.
- Migrated `Release.releaseDate` from an ad hoc string to a nullable Prisma `DateTime` while keeping admin date inputs on simple `YYYY-MM-DD` values.

### 2026-04-24 02:55 -04:00

- Replaced the public About-page YouTube Connect logo with an icon-only 2017 YouTube SVG asset (`youtube-icon.svg`) so the social tile no longer displays the full wordmark.
- Added `Exclusive` as a first-class public navigation item backed by `site_settings.site_content.chrome.nav_exclusive_label`, so the exclusive capture page is reachable from the public nav.
### 2026-04-24 02:39 -04:00

- Added the public `/exclusive` landing page for exclusive-track signup, consent capture, duplicate-safe access, and token-based downloads.
- Added a protected `/admin/audience` workspace for subscriber management, CSV export, exclusive-offer configuration, campaign drafting, test sends, full sends, and delivery logs.
- Added Prisma-backed `Subscriber`, `EmailCampaign`, and `EmailSendLog` models plus the applied `audience_exclusive_email` migration.
- Added Resend-ready server-side email delivery helpers and unsubscribe flow support for compliant campaign sends.
- Added exclusive-track CTA integration on the homepage and `/links`, plus missing admin-editable fields for exclusive page metadata and CTA labels.

### 2026-04-24 01:31 -04:00

- Switched the About-page Connect section back to the official 2017 YouTube SVG wordmark (`youtube.svg`) after verifying that local asset matches the 2017 logo reference.

### 2026-04-24 01:27 -04:00

- Updated the public About-page Connect section to use the new `yt.svg` site icon asset for YouTube instead of the older logo file.

### 2026-04-24 01:11 -04:00

- Moved public site image selection into `/admin/site` so the header mark, About portrait, and Brand Pillars carousel images are all controlled from `site_settings`.
- Added a Meta Pixel foundation for the public site with admin-managed enable/id fields, while keeping tracking inactive until a real pixel ID is provided.
- Renamed the admin-facing `Lyric Lab` surface to `Video Lab`, added `/admin/video-lab`, and left `/admin/lyric-lab` as a redirect for continuity.
- Renamed the local workspace folder from `lyriclab` to `vvviruzcommandcenter` and updated the active run path accordingly.

### 2026-04-23 22:26 -04:00

- Removed unused public-site editor fields from `/admin/site`, including the legacy Hero Text, Short Bio, Long Bio, and Links Page Items inputs.
- Added a dedicated `Statement Text` field for the About page so the public artist statement is now managed directly from the current-site About settings instead of old fallback fields.
- Kept safe read-time fallback behavior so older site-settings records can still hydrate the About statement cleanly until the new field is saved.

### 2026-04-23 20:51 -04:00

- Split the About-page artist statement into separate rendered lines based on the saved line breaks.
- Removed the small `Full Bio` eyebrow text from the public About narrative section.
- Removed the Music and Identity narrative cards from the About page, leaving Intro, Philosophy, and Closing Line.
- Right-aligned the Philosophy section header treatment and centered the Closing Line section content within its card.

### 2026-04-23 20:40 -04:00

- Simplified the About-page top split-card so the left card now centers only the Artist Statement block.
- Removed the About badge, artist name, tagline, and supporting copy from the left About hero card.
- Removed the Current Focus overlay from the right portrait card so the image stands on its own.

### 2026-04-23 20:22 -04:00

- Removed the duplicate inner title from the homepage Brand Pillars carousel so each slide shows a single pillar title instead of two stacked versions.

### 2026-04-23 20:16 -04:00

- Removed the extra hero-text/identity block from the left side of the public homepage hero.
- Re-centered the remaining Official Artist Hub card content so the artist name, tagline, and CTA sit cleanly in the card without the extra text panel.

### 2026-04-23 20:02 -04:00

- Switched the public DB-driven route group to dynamic rendering so public-site content changes show up on refresh without requiring a server restart.
- Applied dynamic rendering to `/`, `/about`, `/music`, `/music/[slug]`, and the shared public layout.
- Removed static release-page generation for the public music detail route so release edits can reflect immediately.
- Confirmed the secure `/admin` area remains server-protected and separate from the public route behavior.

### 2026-04-23 19:47 -04:00

- Rebuilt the public `/links` page into a release-driven campaign landing page sourced from a selected release in `site_settings`.
- Added a Links Page release picker to `/admin/site` so the campaign page can target a specific release without code changes.
- Redesigned the public links experience around a centered cover-art card, blurred cover-art background, and stacked platform buttons.
- Added dedicated button states for Spotify, Apple Music, YouTube Music, and optional YouTube video links, showing only the links that exist on the selected release.
- Normalized external link handling so public release links can recover from missing URL schemes more gracefully.

### 2026-04-23 16:09 -04:00

- Rebuilt the public About page into a more structured artist profile with a stronger hero, a subtle visual anchor, and improved section rhythm.
- Split the biography into distinct narrative blocks: Intro, Philosophy, Music, Identity, and Closing Line.
- Added editable About-page labels and microcopy in site settings for the new narrative blocks, Connect section, and Contact section.
- Introduced the local `artist_image.png` asset from `storage/site_icons` as the About-page visual anchor.
- Updated the Contact section to use `inquiry@vvviruz.com` as the intentional fallback when no contact email or placeholder contact value is set.
- Added stronger live-data fallbacks so the hero still reads well when `short_bio` is empty.

### 2026-04-23 15:54 -04:00

- Reworked the public About page into a top-down structure: About, Full Bio, Connect, and Contact.
- Removed the public `Press / EPK` section entirely from the About page.
- Replaced the old booking/general contact split with a single general contact block.
- Added a new Connect section that renders social links as clickable icon buttons in a horizontal row.
- Simplified the public-site editor so the removed About-page sections no longer show dead configuration fields.

### 2026-04-23 15:21 -04:00

- Strengthened the public homepage hero left column with a subtle layered glow and a framed content block so the intro reads with more weight without overpowering the text.
- Reworked the hero hierarchy to flow cleanly as badge, artist name, tagline, identity stack, and CTA.
- Turned the existing hero text into a dedicated identity-stack block that supports multi-line entries and keeps the hero visually organized.
- Added a new editable `Identity Stack Label` field to public site settings so the new hero label stays site-settings-driven.

### 2026-04-23 15:10 -04:00

- Removed the extra `Listen Now` CTA from the public homepage hero so only the music exploration button remains.
- Removed the status text below the brand pillars carousel for a cleaner presentation.
- Increased the brand pillars carousel interval from 3 seconds to 5 seconds.
- Updated the carousel loop behavior so it continues moving in the same direction through the reset instead of visually reversing.

### 2026-04-23 14:54 -04:00

- Reinstated a featured area inside the homepage hero and added public-site settings support for selecting up to three featured releases.
- Added a release selector to `/admin/site` so featured homepage releases can be picked without hand-editing IDs.
- Rebuilt the brand pillars section as an auto-rotating carousel that uses the `storage/site_icons` assets in the fixed sequence: Music, Fitness, Level Up, Nerdcore, Tech.
- Replaced the text-based public header mark with the `logo.png` site icon while keeping editable alt text in site settings.
- Updated public release cards to use a full-height vertical flex layout, clamp descriptions to three lines, and pin streaming buttons to the bottom for consistent alignment.
- Extended the public asset route so `site_icons` can be served safely on the public website.

### 2026-04-23 14:24 -04:00

- Simplified the public homepage to exactly three sections: hero, brand pillars, and latest drops.
- Removed the featured-release card from the homepage so it no longer reads like a fourth section.
- Limited the homepage release strip to the three most recent public releases.
- Reworked the public footer into a single copyright line driven by `site_settings`.
- Removed the now-unused homepage featured-release copy fields and old multi-column footer copy fields from the editable public-site content model.

### 2026-04-23 14:08 -04:00

- Expanded `site_settings.site_content` so the public website now centralizes global page copy, chrome labels, footer copy, empty states, and public metadata from one editable source.
- Added a dedicated metadata/SEO section to the `/admin/site` editor for site-wide title/description plus Music, About, Links, and release-not-found metadata text.
- Switched the public layout and public page metadata to read from `site_settings` instead of hardcoded strings, while keeping release-specific content in `releases` where it belongs.
- Stabilized the default brand-pillar ids so public-site content defaults stay consistent across saves.

### 2026-04-23 22:00 -04:00

- Reworked the public About-page content model so `Intro`, `Philosophy`, and `Closing Line` each have their own dedicated site-settings text field instead of being derived from one pooled about-content source.
- Removed the old `About Content` editor field from the public-site settings UI and aligned the About-page editor with the actual three-block public layout.
- Added read-time fallbacks so existing saved site settings preserve the current About-page copy until you manually refine the new dedicated fields.

### 2026-04-23 21:55 -04:00

- Reworked the public About-page Connect section into interactive platform tiles with subtle branded accent styling, hover motion, and a centered glow treatment behind the icon group.
- Replaced the old connect sentence with an editable `connect_heading` field in `site_settings` so the section now uses a short branded headline instead of passive body copy.
- Updated the public-site admin editor and validation schema to match the new Connect-section settings shape.

### 2026-04-23 21:41 -04:00

- Audited the full public site and aligned `site_settings` with the current live UI so remaining visible static copy is now editable instead of hardcoded.
- Removed stale public-site settings that no longer map to the current design, including old home/about/link labels from earlier layouts.
- Added shared platform-label settings for public music chips and links-page CTA buttons, and wired the public pages/components to use them.
- Added a configurable public release not-found page so invalid `/music/[slug]` routes no longer fall back to framework-default copy.
- Updated the About-page contact email fallback to use the site-settings value instead of a hardcoded string.

### 2026-04-23 21:30 -04:00

- Simplified the public `/links` page by removing the extra `Latest Release` label and the `Streaming` label above the platform buttons.
- Changed the links-page badge text default to `Latest Release` and normalized older saved `Link Hub` values forward so the current site updates without manual cleanup.
- Removed the now-unused links-page label fields from the site-settings schema and admin editor.

### 2026-04-23 21:25 -04:00

- Simplified the public About-page Contact section to only show the centered microcopy and email address.
- Removed the unused `Contact`, `Direct contact`, and `General inquiries` labels from both the public render and the site-settings editor/schema surface.

### 2026-04-23 21:20 -04:00

- Moved the remaining public About-page hardcoded labels into `site_settings` so the statement heading, narrative heading, contact title, and contact email label are all admin-editable.
- Centered the About narrative heading and fully centered the Contact section layout and card content.
- Kept the About page aligned with the "site settings drives public copy" rule instead of leaving one-off hardcoded strings in the public UI.

### 2026-04-23 21:09 -04:00

- Rebuilt the public About-page Connect section around real social logo assets instead of icon buttons.
- Downloaded Instagram, TikTok, X, and YouTube SVG logos into `storage/site_icons` and served them through the existing public asset pipeline.
- Centered the Connect section layout and removed the extra Connect eyebrow so the section reads cleaner and more intentionally.

### 2026-04-23 00:39 -04:00

- Fixed public-site settings validation so blank lines inside bio/about text are allowed as expected.
- Changed link-row validation to ignore empty lines and return a clearer error only when a social/link-hub row has content but is missing either its label or URL.
- Added helper copy in the public-site admin editor to make the multiline-bio and `Label | URL` behavior clearer.

### 2026-04-23 00:09 -04:00

- Moved public website settings off the admin overview and into a dedicated `/admin/site` page with its own admin nav link.
- Improved release slug editing with auto-suggest behavior tied to the title plus a lock/custom toggle so release URLs are easier to manage safely.
- Added stricter public publish-readiness rules for releases: core public fields now gate the `is_published` toggle in the UI, and invalid public-publish saves are rejected server-side.

### 2026-04-22 23:08 -04:00

- Made the `Release planning` header block on the releases page sticky so it stays visible while scrolling through the release list.
- Matched the sticky state to the command-center theme with a darker surface, stronger border separation, and backdrop blur under the admin navbar.

### 2026-04-22 23:58 -04:00

- Built the public vvviruz website on the locked route set: `/`, `/music`, `/music/[slug]`, `/about`, and `/links`.
- Added public release fields and `site_settings` to the Prisma/SQLite schema, plus a dedicated public repository layer so UI components do not query Prisma directly.
- Kept `/admin` fully protected and separate while removing the old top-level public redirect routes that conflicted with the new route structure.
- Added a public-site section to release editing and a site-settings editor on the admin home page so public content can be managed from the current command center.
- Made published release cover art safely readable on the public site without opening other protected asset types.

### 2026-04-22 22:00 -04:00

- Enforced release stage progression in order: concept, cover art, beat made, lyrics, recorded, mix/mastered, then published.
- Updated the release snapshot so `Current Stage`, `Next Action`, and `Blockers` all follow the same ordered stage model.
- Inserted cover art into the stage flow as a required gate without adding a new checkbox field.
- Reordered the release detail sections so concept, cover art, lyrics, and stage completion now follow a clearer working order.
- Updated shared release stage labeling so the release list and release detail page stay in sync.

### 2026-04-21 16:36 -04:00

- Migrated structured app persistence from ad hoc JSON files to SQLite via Prisma.
- Added a repository layer under `lib/repositories/*` so route handlers and components can keep stable contracts while storage lives behind cleaner adapters.
- Moved releases, release tasks, release streaming links, lyric project metadata, lyric lines, copy entries, admin user metadata, and admin sessions into the database.
- Kept large media assets and generated files on disk under `storage/`.
- Added Prisma scripts, initial migration files, and JSON-to-SQLite import tooling.
- Imported the current local JSON workspace into SQLite and verified the migration counts.

### 2026-04-21 15:26 -04:00

- Rewrote the README into a cleaner public-facing project overview.
- Tightened the positioning so the repo reads well for recruiter and portfolio review.
- Prepared the repository for public visibility.

### 2026-04-21 14:46 -04:00

- Updated WSL and verified the app runs successfully on port `3000`.

### 2026-04-21 01:55 -04:00

- Completed the secure `/admin` lockdown with server-enforced auth, sessions, and TOTP-based 2FA.

### 2026-07-16 - Fan knowledge and catalog foundation

- Consolidated series, albums, EPs, and mixtapes into the existing Project records with ordered releases, project artwork, release dates, platform links, and format-aware structured data. Legacy `/albums` URLs permanently redirect into `/projects`.
- Added deterministic release CTAs with optional Release Detail overrides and automatic project, playlist, Vault, or catalog fallback context.
- Added approved-only structured release annotations for lyric, reference, story, and language explanations with optional source links.
- Added a compact Latest Intel return feed and a release-linked or standalone Vault catalog with external checkout URLs only.
- Added `/admin/fan-content` for managing annotations, Latest Intel entries, and Vault items; project and album-like content is managed once in Public Site settings.
- Extended first-party analytics, sitemap output, Supabase RLS setup, and database snapshot export/restore coverage for all new content records.

### 2026-07-17 - Breaking Barz anchor integrity

- Reworked release annotations into Breaking Barz, with one canonical Unicode-normalized lyric document and zero-based, section-relative line anchors that ignore headings and spacer lines.
- Added exact excerpt and lyric-document hashes, conservative re-anchoring after lyric edits, and atomic release saves that hide annotations whenever their selected bars cannot be mapped safely.
- Consolidated annotation creation, repair, publishing, and archiving into Release Detail; `/admin/fan-content` now provides a cross-release readout instead of a competing editor.
- Replaced detached public annotation cards with selectable inline lyric highlights, accessible range markers, delayed summaries, persistent desktop explanations, and a mobile bottom sheet using shareable `?bar=` state.
- Extended generic first-party analytics and database snapshots for annotation interactions and anchor fields. Restores now revalidate every non-archived anchor and preserve broken content privately for manual repair.
- Added focused anchor regression coverage for line insertion, edited bars, duplicate sections, ambiguous matches, and Unicode NFC handling.

### 2026-07-20 - Site-wide Latest Intel return loop

- Replaced the homepage-only Latest Intel block with one shared public rail sourced from the five newest published updates.
- Added desktop-only sticky rotation, manual navigation, reduced-motion support, non-sticky mobile behavior, and centralized exclusions for conversion-focused routes.
- Added Draft and Published admin groupings with edit, publish, and unpublish controls that preserve the original publication order.
- Added tagged public-query caching and meaningful per-slide analytics that require 50% visibility for 750 milliseconds and deduplicate by Intel item and page visit.
- Added a focused route-policy regression script through `npm run test:latest-intel`.

### 2026-07-24 - Discovery workflow cleanup

- Removed speculative FAQ and duplicate indexing-control placeholders from Release Detail.
- Kept `Publicly Visible` as the single source of truth for public release availability and sitemap inclusion.
- Replaced the stale structured-data preview copy with computed Search Visibility and Structured Data readouts that reflect the current release state.

### 2026-07-24 - Photo Lab retirement

- Removed the unused Photo Lab preview route and its Promo and Release Detail entry points.
- Kept external artwork generation as the working creative process while preserving the Command Center's existing cover upload, storage, readiness, and public delivery behavior.

### 2026-07-27 - Vault Coming Soon experience

- Reworked `/vault` into a focused five-track digital-drop experience while preserving the existing Public Site enable toggle, editable copy, Vault item records, analytics, and backups.
- Replaced the generic benefit-card grid with a cinematic product hero, five-track locked readout, compact buyer checklist, and a single notification or purchase action.
- Clarified the planned pricing as pay what you want with a `$9.99` minimum and prepared the existing external checkout field for Gumroad without adding unfinished payment or entitlement infrastructure.
- Kept `/exclusives` as the free notification/early-access destination until a public Vault bundle with a Gumroad checkout URL is ready.

### 2026-07-27 - Vault waitlist capture

- Added inline Vault email capture through the existing validated, throttled, honeypot-protected subscriber pipeline.
- Vault signups require explicit consent, preserve UTM/referrer context, appear as a dedicated `vault` source in Audience, and never expose exclusive-preview access.
- Gumroad remains the primary action when checkout is available; the future-drop signup becomes a secondary, optional action.

### 2026-07-27 - Commission availability and quote flow

- Kept Commissions discoverable in public navigation while using the existing setting as an accepting-requests switch.
- Added a deliberate closed-state experience and a matching server-side guard so disabled commissions cannot receive direct API submissions.
- Replaced misleading fixed public prices with per-project quote guidance while preserving budget qualification, request records, and admin quote handling.
- Wired the configurable commissions page title and added an admin availability readout clarifying what visitors can currently access.

### 2026-07-28 - Public catalog and track-context cleanup

- Added Public Catalog, Needs Attention, and Hidden/Draft release views so fan-accessible records and their immediate metadata gaps are easier to review.
- Consolidated public release storytelling around the Track Profile Summary and structured context fields while retaining legacy long descriptions as read-only fallbacks.
- Added Metaphor / Wordplay to Breaking Barz annotations and expanded catalog search to include public track context.
- Isolated Vault waitlist capture from exclusive-preview delivery settings and removed the obsolete Vault notification URL control.

### 2026-07-28 - Admin error handling foundation

- Added one backward-compatible admin error contract for API routes and Server Actions, including safe operator messages, stable error codes, optional field errors, retry guidance, and request IDs for matching a visible failure to server logs.
- Replaced unsafe direct JSON parsing across admin create, save, upload, delete, import, Audience, Ad Lab, Playlist, Project, Breaking Barz, Link Hub, Appears On, and Fan Content workflows so empty or non-JSON deployment responses no longer surface browser parsing errors.
- Added shared admin loading and recovery boundaries, reusable error presentation, guarded asset-upload responses, and regression coverage for structured, legacy, empty, and unreadable responses.

### 2026-08-01 - Breaking Barz discovery feed

- Added a public `/breaking-barz` discovery feed with artist, song, and type filters; canonical detail pages; streaming links; verified/interpretive labels; and a responsive fan suggestion form.
- Added `/admin/breaking-barz` for standalone breakdowns, private fan review, approval/rejection history, versioned publishing, and withdrawal. Release-linked entries remain edited from Release Detail.

- Release annotations now synchronize into versioned Breaking Barz entries in the same transaction. Draft revisions preserve the last published title, artists, links, categories, excerpt, summary, and breakdown until the revision is published.
- Added persistent submission throttling, a honeypot, sitemap and backup coverage, SQLite migrations, matching PostgreSQL schema support, and default-dry-run inventory/backfill tools.
- Run `npm run breaking-barz:inventory`, `npm run breaking-barz:backfill`, and then `npm run breaking-barz:backfill -- --apply` after reviewing the dry-run report. Production writes additionally require `--confirm-production-write`.
- Added `npm run test:breaking-barz-discovery` to verify public-version stability and release-annotation synchronization against a disposable database copy.

### 2026-08-10 - Ad Lab daily timing evidence foundation

- Separated authoritative Delivery-based campaign timing from optional Video, Engagement, and Reach enrichment so shorter or missing optional exports do not discard valid daily spend evidence.
- Added per-view coverage provenance, Delivery-owned canonical spend, explicit cross-view reconciliation warnings, and analysis-window labels that prevent copied spend from being counted twice.
- Added an immutable, administrator-reviewed Meta account timezone registry with explicit conflict replacement and supersession history.
- Extended SQLite/PostgreSQL schemas, private import preview/commit, evidence generation, ranking, cleanup, RLS, and backup/restore rehearsals for the new contract.
