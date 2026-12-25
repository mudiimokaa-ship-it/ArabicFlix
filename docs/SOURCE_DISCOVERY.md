# ArabicFlix — Source Discovery Registry

Updated: 2026-12-25

This registry separates metadata/discovery sources from playable video providers. A title appearing in a catalog is not proof that a playable episode is available.

## Candidate providers to investigate

| Provider | URL | Coverage / observed evidence | ArabicFlix use |
|---|---|---|---|
| Arabeem TV Network | https://arabeem.com/ | Egyptian network site describes films and series, free HD content, 500+ exclusive episodes, and features Yawmiyat Wanees with a Dailymotion player link. | High-priority candidate. Inspect title pages and player URLs; map only verified episode IDs. |
| WatanFlix | https://watanflix.com/ar | Arabic series, films and plays; its official YouTube channel is linked from the site. | High-priority candidate; inspect direct playable pages and official channel. |
| Shahid | https://shahid.mbc.net/ar | Arabic film and series platform; free and paid availability varies by title. | Availability/deep-link metadata; do not assume direct third-party playback. |
| STARZPLAY Arabic | https://starzplay.com/en/arabic | Arabic films and series, including an Egyptian-series category and some free-labelled items. | Availability/deep-link metadata; verify Egypt region and playback restrictions. |
| Netflix Egypt | https://www.netflix.com/eg-en/browse/genre/81207583 | Egyptian movies and TV catalog. | Availability/deep-link metadata only. |
| Tubi Arabic | https://tubitv.com/category/arabic | Free ad-supported Arabic catalog; country availability varies. | Check Egypt availability and title-level playback. |
| Plex | https://watch.plex.tv/ | Free movies and live TV; Arabic catalog varies by country. | Check Egypt availability and title-level playback. |
| Aflamuna | https://aflamuna.online/ | Independent Arab cinema, rotating selection. | Candidate for standalone film links; not a comprehensive Egyptian-series source. |
| FilmDoo Arabic | https://www.filmdoo.com/arabic/ | Independent/festival Arabic films, mix of rental/purchase/free. | Film availability/deep links. |
| UVO TV Arab World | https://uvotv.com/arabworld | Live Arabic TV channels; some channels may show films. | Live-channel discovery, not episode mapping. |
| Rotana Studios | https://www.rotanastudios.com/en/library | Large Arabic film library; site promotes a 2,000+ title collection. | Find official title pages, trailers and distribution destinations. |
| elCinema | https://elcinema.com/ | Arabic film/TV database with titles, cast, crew, synopses and related videos. | Metadata matching and alias resolution, not assumed video hosting. |

## Additional official channel leads

- Rotana Cinema: https://www.youtube.com/@rotanacinematv
- Rotana Cinema KSA: https://www.youtube.com/@RotanaCinema_KSA
- El Sobky Production: https://www.youtube.com/@sobkyproductions
- Misr International Films: https://www.youtube.com/channel/UCeObuRp8DAS-ubBtXQRt0
- Al Arabia Cinema: https://www.youtube.com/channel/UCKckQm50S8caMgcUTgtxj
- Series & Movies (Ams): https://www.youtube.com/@seriesmovies7748

## Integration rules

1. Keep provider records separate from TMDB metadata.
2. A playable mapping must identify a specific movie or a specific season/episode, not just a series.
3. Store provider name, canonical title, season/episode, source URL or video ID, availability/region notes, last-checked timestamp, and verification status.
4. Do not mark a title playable until its actual playback URL/ID is tested.
5. Prefer official provider pages, official channels, and embeddable sources that expose a stable playback URL.
6. Torrent/index sites may be used only as non-playback discovery signals (for example, confirming alternate spellings or season naming); do not ingest torrent/magnet links or pirate stream URLs into the add-on.

## First concrete lead

Arabeem's homepage currently features Yawmiyat Wanees and links to a Dailymotion player. This is a promising non-Maspero lead, but the exact episode-to-video mapping still needs inspection and testing before adding it to the live catalog.
