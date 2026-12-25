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


## Additional discoveries — 2026-12-25

| ArabicFlix title | Source | What was verified | Integration status |
|---|---|---|---|
| الجماعة | Dailymotion playlist https://www.dailymotion.com/playlist/x713i1 | Search preview lists full episodes 1–27, with runtimes around 38–47 minutes. A separate episode-1 page is https://www.dailymotion.com/video/x7zh8qb. | Discovery lead only; do not ingest as a playable source until provider/player suitability is established. |
| كلبش | TeN TV Dailymotion page https://www.dailymotion.com/video/x73egg1 | TeN TV description links to the full episode 26 on YouTube (`WiVxw2PlBNQ`) and to a full-episodes collection. | YouTube ID is a candidate; verify title/channel/video availability before mapping it to the correct season and episode. |
| هبة رجل الغراب | Shahid VIP Dailymotion profile https://www.dailymotion.com/user/MBCShahid | Search preview lists multiple full-length season-2 episodes (including episodes 1–29) and an episode 40 listing. | Discovery lead; confirm each episode and exact season before mapping. |
| رمضان كريم — S1 | Shahid https://shahid.mbc.net/ar/series/Ramadan-Kareem/season-2136833527-2148062527 | Shahid page lists 30 episodes and labels one episode free in the current page snapshot. Apple TV Egypt also lists the season and episode metadata. | Official availability/deep-link lead; playback remains on provider platform, not a direct Stremio stream. |
| رمضان كريم — S2 | Shahid https://shahid.mbc.net/ar/series/Ramadan-Kareem/series-2136833527 | Shahid page lists 30 episodes and one free episode in the current page snapshot. | Official availability/deep-link lead; playback remains on provider platform. |
| العراف | Dailymotion playlist https://www.dailymotion.com/playlist/xd5iq6 | Playlist preview contains clips labelled parts 1–4, not verified full episodes. | Not accepted as episode source; retain only as a weak discovery lead. |
| سلسال الدم | MBC مصر Dailymotion playlist https://www.dailymotion.com/playlist/x5u6d6 | Playlist preview contains short promotional clips (mostly under 3 minutes), not full episodes. | Not accepted as episode source. |

Search references used: turn576567search0, turn576567search1, turn576567search4, turn576567search7, turn576567search10, turn576567search12, turn204138search0, turn204138search1, turn204138search8, turn204138search12.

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


## Additional discoveries — 2026-12-25 (catalog pass 2)

| ArabicFlix title | Source | What was verified | Integration status |
|---|---|---|---|
| اللعبة — S1 | Shahid https://shahid.mbc.net/ar/series/%D8%A7%D9%84%D9%84%D8%B9%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-1/season-392306-392307 | Official season page lists 30 episodes with runtimes; page snapshot labels one episode free. | Official provider deep link only; no direct Stremio media URL verified. |
| اللعبة — S4 | Shahid https://shahid.mbc.net/ar/series/%D8%A7%D9%84%D9%84%D8%B9%D8%A8%D8%A9%3A-%D8%AF%D9%88%D8%B1%D9%8A-%D8%A7%D9%84%D8%A3%D8%A8%D8%B7%D8%A7%D9%84-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-4/season-392306-977532 | Official page lists 30 episodes with runtimes; one episode labelled free in snapshot. | Official provider deep link only. |
| اللعبة — S5 | Shahid https://shahid.mbc.net/ar/series/Al-Le%27ba/series-392306 | Official page lists 30 episodes with runtimes; one episode labelled free in snapshot. | Official provider deep link only. |
| المداح | MBC مصر verified YouTube https://www.youtube.com/watch?v=aTVA1BYg_a4 | Video is explicitly titled episode 1 of «المداح: أسطورة العودة» (season 4) and is published by verified MBC مصر channel. | Strong official candidate, but the current ArabicFlix metadata record must be matched to this season/episode before adding a stream. |
| البيت الكبير — S1 | EMPCTV / مدينة الإنتاج الإعلامي Dailymotion playlist https://www.dailymotion.com/playlist/x7hmel | Playlist identifies the series and shows full-length entries; episode 1 runtime 35:31 and episode 2 runtime 40:54 in the preview. | Discovery lead only; Dailymotion playback is not implemented in Stremio. |
| نصيبي وقسمتك — S1 | Alhayah Series TV YouTube https://www.youtube.com/watch?v=xYg8k8kYWZI | Video is titled episode 1, story «سبعة الصبح», and description identifies the official Alhayah Series TV channel; anthology format is described. | Candidate; verify channel status and exact episode mapping against the catalog before ingestion. |

No direct in-app streams were added in this pass: Shahid pages are provider pages, Dailymotion playlist pages are not direct media URLs, and the YouTube candidates need exact season/episode matching against the current catalog first.

Search references: turn220493search0, turn220493search9, turn220493search10, turn220493search12, turn220493youtube108, turn220493youtube109.


## Additional discoveries — 2026-12-25 (catalog pass 3)

| ArabicFlix title | Source | What was verified | Integration status |
|---|---|---|---|
| ساكن قصادي | صوت القاهرة — قناة الدراما, Dailymotion https://www.dailymotion.com/playlist/x3juh2 | Playlist preview shows numbered full-length episodes 1–16 (including alternating entries in the page snapshot), with runtimes generally 28–50 minutes. Episode 1 direct page: https://www.dailymotion.com/video/x2rgk2m. | Strong catalog lead from the production company's channel; Dailymotion playback is not yet supported in-app. |
| عائلة الحاج متولي | Maspero Drama verified YouTube https://www.youtube.com/watch?v=t8Dk26img5U | Exact title identifies episode 01 of 34; publisher is the verified Maspero Drama channel. | Official YouTube mapping candidate. Existing catalog has this series; verify season/episode object and current video availability before changing the live record. |
| عائلة الحاج متولي | WATCH IT https://www.watchit.com/watch/ar/series/%D8%B9%D8%A7%D8%A6%D9%84%D8%A9-%D8%A7%D9%84%D8%AD%D8%A7%D8%AC-%D9%85%D8%AA%D9%88%D9%84%D9%8A/series-108 | Official platform page confirms the series, year 2001, one season, and cast; episode listing is linked from the page. | Provider deep link only; subscription platform, no direct Stremio stream verified. |
| بوابة الحلواني | WATCH IT https://www.watchit.com/watch/ar/series/%D8%A8%D9%88%D8%A7%D8%A8%D9%87-%D8%A7%D9%84%D8%AD%D9%84%D9%88%D8%A7%D9%86%D9%8A--/series-346 | Official platform page confirms 1992 series, one season, historical/music-drama metadata and cast. | Provider deep link only; no direct Stremio stream verified. |
| تامر وشوقية — S1 | Shahid https://shahid.mbc.net/ar/series/%D8%AA%D8%A7%D9%85%D8%B1-%D9%88%D8%B4%D9%88%D9%82%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-1/season-1009741-1009743 | Official page lists 30 episodes with titles and runtimes; page says subscription required. | Provider deep link only. |
| تامر وشوقية — S5 | Shahid https://shahid.mbc.net/ar/series/Tamer-Wa-Shawqiyya-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-5/season-1009741-1009750 | Official page lists 30 episodes with titles and runtimes; page says subscription required. | Provider deep link only. |
| هوانم جاردن سيتي — S2 | Maspero / National Media Authority playlist https://www.youtube.com/playlist?list=PL9KkecclNUBTV7wu4vxdM8X0TPVyyFdWt | A recent episode-30-of-38 page explicitly links to this Maspero Drama playlist and identifies the National Media Authority archive. | Official playlist lead; reconcile exact playlist entries with catalog before mapping. |

No new live stream records were added in this pass. Dailymotion pages are not direct media URLs; WATCH IT and Shahid remain provider pages; YouTube candidates require exact per-episode matching and playback verification.

Search references: turn944896search0, turn944896search3, turn944896youtube96, turn944896search4, turn944896search7, turn944896search8, turn944896search13, turn944896search12.
