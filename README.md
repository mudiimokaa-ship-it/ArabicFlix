# ArabicFlix

A Stremio add-on for discovering Arabic-language movies and series.

## Current capabilities
- Arabic movies and series catalogs.
- Metadata for catalog entries.
- Stream handler prepared for Stremio's native YouTube playback using `ytId`.
- No scraped media URLs, torrents, DRM bypass, or unauthorized stream links.

## Content policy
Only add a YouTube video ID when the video is published by an official rights-holder or the rights-holder has explicitly authorized playback/distribution. A channel being visible on YouTube is not, by itself, proof that every upload is licensed.

## Deployment
- Node.js 20+
- Build: `npm install`
- Start: `npm start`
- Manifest: `/manifest.json`

The current sample catalog entry is a placeholder and does not have a playable stream. It will be replaced with verified Arabic titles as rights-cleared entries are curated.
