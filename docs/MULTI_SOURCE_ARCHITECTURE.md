# ArabicFlix — Multi-Source Architecture

Updated: 2026-12-25

## Goal

Evolve ArabicFlix from a metadata-first catalog with manually mapped YouTube IDs into a multi-provider add-on. A single movie or episode may have more than one independently verified provider result. Provider failures must not break catalog browsing or other providers.

This design is for sources that are licensed, officially published, public-domain, or otherwise explicitly authorized for redistribution/linking. It does not implement scraping or extraction of unauthorized streams, DRM circumvention, or hidden-player bypasses.

## Reference: AKO Arabic Sources

The public Stremio Addons listing describes AKO Arabic Sources v1.4.1 as a configurable add-on covering 16 Arabic-oriented sources, with 43 catalogs in its full manifest and a stream-only overlay option. Its listing claims direct HTTPS MP4 and HLS playback and built-in Arabic SRT subtitles.

Reference listing: https://stremio-addons.net/addons/ako-arabic-addon

Important verification caveat: the listing's manifest status is shown as Checking; direct manifest/configurator inspection was not available during this review. Its source count, playback claims, and current uptime are therefore treated as listing claims, not independently verified facts. ArabicFlix should learn from the configurable multi-provider model, not copy its private implementation or assume every named source is authorized.

## Current ArabicFlix baseline

- src/catalog.js combines data/catalog.json and data/tmdb-catalog.json.
- getCatalog and getMeta are metadata-first.
- Stream resolution currently supports YouTube IDs only (ytId).
- Dailymotion references in data/tmdb-catalog.json are discovery records and are not returned as playable streams.
- src/server.js exposes the Stremio catalog, meta, and stream resources.
- Render deploys from pushes to main.

## Target request flow

1. Stremio requests a catalog or metadata item.
2. ArabicFlix resolves the canonical title and stable TMDB-backed ID.
3. For a stream request, the resolver fans out only to enabled providers configured for that content type.
4. Each provider returns zero or more normalized candidates.
5. The normalizer rejects non-HTTPS URLs and unsupported/unknown media types; it accepts only verified YouTube IDs or direct HTTPS MP4/HLS media URLs from approved providers.
6. Candidates are deduplicated and ranked by verification, source reliability, and media compatibility.
7. Stremio receives all valid candidates, each with provider name, quality/language labels where known, and an honest source description.

A provider timeout or parse failure must be isolated and must never prevent other provider results from being returned.

## Provider contract

Each provider adapter should expose:
- id: stable provider key.
- name: user-visible provider name.
- enabled: explicit configuration flag.
- supports: content types supported (movie, series, episode, live).
- search(query, context): return candidate title matches, not guessed matches.
- resolve(candidate, context): return normalized playable candidates only when the provider is authorized and the media URL is directly available.
- healthcheck(): optional status check that does not expose secrets.

Normalized stream candidate:
- url for direct HTTPS MP4 or HLS (.m3u8) media URLs.
- ytId only for a verified YouTube video ID.
- name and description with the provider clearly identified.
- Optional behaviorHints only when supported and verified.
- verifiedAt, verificationStatus, and region retained internally for audit and ranking.

Never treat a watch-page URL, Dailymotion page ID, iframe URL, or HTML page as a direct media URL.

## Rollout phases

### Phase 1 — Safe resolver foundation
- Preserve existing YouTube behavior.
- Add a provider registry and strict stream-candidate validator.
- Add timeouts, per-provider error isolation, deduplication, and deterministic ranking.
- Add unit tests for HTTPS validation, MP4/HLS acceptance, YouTube IDs, rejected watch pages, duplicates, and provider failure isolation.

### Phase 2 — Authorized source integrations
- Add one provider at a time only after confirming its terms/authorization and stable public interface.
- Prefer official YouTube channels, official publisher pages with direct authorized media, public-domain archives, and user-owned media.
- Keep metadata/deep links separate from playable streams.

### Phase 3 — Catalog and subtitle enrichment
- Add optional provider catalogs without duplicating the home screen.
- Add Arabic subtitle resources only from authorized subtitle sources.
- Add source-level health and last-verified timestamps.

### Phase 4 — Production verification
- Test manifest, catalog, meta, and stream responses against Stremio's SDK.
- Verify playback in Stremio on desktop and Android for each supported media type.
- Verify Render deployment and health after each main-branch push.
- Never mark a provider working based only on a successful HTTP response from its search page.

## Acceptance criteria

- Existing ArabicFlix catalogs and YouTube streams remain unchanged.
- One failing provider cannot break another provider.
- Every stream response is either a verified YouTube ID or a direct authorized HTTPS media URL.
- No Dailymotion watch-page IDs or generic page URLs are mislabeled as playable media.
- Stream-only mode can return sources without adding duplicate catalogs.
- Provider status and last verification time are visible in internal logs or diagnostics.