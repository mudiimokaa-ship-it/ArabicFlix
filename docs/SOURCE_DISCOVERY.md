# ArabicFlix — Source Discovery Registry

Updated: 2026-12-25 — expanded playlist research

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


## Verified playlist leads found in the latest pass

These are concrete episode-playlist pages, not yet integrated as playable Stremio streams. Playlist presence does not guarantee every episode remains available in Egypt.

| Existing ArabicFlix title | Provider/channel shown | Playlist | Observed coverage |
|---|---|---|---|
| الكبير أوي — S1 | TeN TV / Melody Drama | https://www.dailymotion.com/playlist/x7u4lh and https://www.dailymotion.com/playlist/x6brwv | Season 1 episodes and Season 2 episodes are listed as full episodes. |
| الكبير أوي — S2 | Melody Drama | https://www.dailymotion.com/playlist/x6brwx | Season 2 full-episode playlist. |
| راجل وست ستات — S1 | EMPCTV — مدينة الإنتاج الإعلامي | https://www.dailymotion.com/playlist/x7ewe8 | Episodes 1–4 explicitly listed; playlist needs full pagination review. |
| ساكن قصادي | صوت القاهرة — قناة الدراما | https://www.dailymotion.com/playlist/x3juh2 | Episodes 1, 2, 3, 4, 6, 8, 10, 12, 14, 16 surfaced in the playlist preview. |
| سابع جار | The Producers Films | https://www.dailymotion.com/playlist/x7dnst and https://www.dailymotion.com/playlist/x6vtu1 | Playlist previews include episodes through 67; episode-by-episode reconciliation still needed. |
| يوميات زوجة مفروسة أوي — S2 | TeN TV | https://www.dailymotion.com/playlist/x77qee | Season 2 episodes, including episode 29, surfaced. |
| يوميات ونيس — S4 | Arabeem TV | https://www.dailymotion.com/playlist/x7fdd2 | 32 full-episode entries; exact Dailymotion video IDs were mapped to season 4 episodes 1–32 in data/tmdb-catalog.json. |

## Stremio playback constraint for Dailymotion

The Stremio SDK accepts url only for direct media URLs, ytId for its built-in YouTube playback, or externalUrl to open a webpage in a browser. A Dailymotion watch-page URL is not a direct media URL. Dailymotion's current embed flow requires a valid Player ID. Therefore these Dailymotion IDs are recorded as verified page references, not falsely advertised as in-app playable streams. A supported player/authorization integration must be tested before marking them playable.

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
