# ArabicFlix

A Stremio add-on for discovering Arabic-language movies and series.

## Catalog
- Curated entries live in `data/catalog.json`.
- Bulk-imported Egyptian Arabic movie and series metadata lives in `data/tmdb-catalog.json`.
- Series metadata includes all available seasons and episodes returned by TMDB.
- Imported metadata is not a video stream. A playable source must be added separately and verified.

## Bulk metadata import
1. Create a TMDB API key.
2. Set `TMDB_API_KEY` in the environment.
3. Run `npm run import:catalog`.
4. The importer discovers Egyptian productions with Arabic as the original language, imports two discovery pages of movies and series, and retrieves season/episode metadata.
5. Review the generated catalog before deployment.

The importer preserves manually curated entries and writes TMDB entries separately. It does not download, scrape, or extract video files or stream URLs.

## Multi-source roadmap
- The planned provider architecture, source-verification rules, and rollout phases are documented in `docs/MULTI_SOURCE_ARCHITECTURE.md`.
- Providers are kept separate from catalog metadata; only verified YouTube IDs or authorized direct HTTPS media URLs may be returned as playable streams.

## Playback
- YouTube video IDs can be used with Stremio's built-in YouTube playback support where the video is available.
- Direct HLS/DASH sources must be explicitly authorized and validated before being added.
- Metadata-only entries may appear in the catalog without a playable stream until a source is configured.

## Deployment
- Node.js 20+
- Build: `npm install`
- Start: `npm start`
- Manifest: `/manifest.json`
