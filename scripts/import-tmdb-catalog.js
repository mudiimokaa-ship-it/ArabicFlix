import { readFile, writeFile } from "node:fs/promises";

const apiKey = process.env.TMDB_API_KEY;
if (!apiKey) {
  console.error("Missing TMDB_API_KEY. Add it as an environment variable before importing.");
  process.exit(1);
}

const BASE = "https://api.themoviedb.org/3";
const IMAGE = "https://image.tmdb.org/t/p/w500";

async function tmdb(path, params = {}) {
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", apiKey);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`TMDB ${response.status} for ${path}: ${await response.text()}`);
  return response.json();
}

async function discover(kind) {
  const results = [];
  for (const page of [1, 2]) {
    const data = await tmdb(`/discover/${kind}`, {
      with_origin_country: "EG",
      with_original_language: "ar",
      sort_by: "popularity.desc",
      include_adult: "false",
      page,
      language: "ar-EG"
    });
    results.push(...(data.results || []));
  }
  return results;
}

function poster(path) {
  return path ? IMAGE + path : "";
}

function genres(item) {
  return (item.genre_ids || []).map(String);
}

async function importMovie(movie) {
  return {
    id: `arabicflix:tmdb:movie:${movie.id}`,
    type: "movie",
    name: movie.title || movie.original_title,
    description: movie.overview || "",
    poster: poster(movie.poster_path),
    background: poster(movie.backdrop_path),
    releaseInfo: (movie.release_date || "").slice(0, 4),
    genres: genres(movie),
    tmdbId: movie.id,
    sourceStatus: "metadata-only"
  };
}

async function importSeries(show) {
  const details = await tmdb(`/tv/${show.id}`, { language: "ar-EG" });
  const videos = [];
  for (const season of (details.seasons || []).filter(s => s.season_number > 0)) {
    const seasonData = await tmdb(`/tv/${show.id}/season/${season.season_number}`, { language: "ar-EG" });
    for (const episode of seasonData.episodes || []) {
      videos.push({
        id: `arabicflix:tmdb:tv:${show.id}:s${season.season_number}e${episode.episode_number}`,
        title: episode.name || `الحلقة ${episode.episode_number}`,
        season: season.season_number,
        episode: episode.episode_number,
        thumbnail: poster(episode.still_path),
        overview: episode.overview || "",
        released: episode.air_date || "",
        sourceStatus: "metadata-only"
      });
    }
  }

  return {
    id: `arabicflix:tmdb:tv:${show.id}`,
    type: "series",
    name: details.name || show.name,
    description: details.overview || "",
    poster: poster(details.poster_path || show.poster_path),
    background: poster(details.backdrop_path || show.backdrop_path),
    releaseInfo: (details.first_air_date || "").slice(0, 4),
    genres: (details.genres || []).map(g => g.name),
    tmdbId: show.id,
    videos,
    sourceStatus: "metadata-only"
  };
}

const [movies, shows] = await Promise.all([discover("movie"), discover("tv")]);
const importedMovies = await Promise.all(movies.map(importMovie));
const importedShows = [];
for (const show of shows) importedShows.push(await importSeries(show));

const existing = JSON.parse(await readFile(new URL("../data/catalog.json", import.meta.url), "utf8"));
const preserved = existing.filter(item => !String(item.id).startsWith("arabicflix:tmdb:"));
const catalog = [...preserved, ...importedMovies, ...importedShows];
await writeFile(new URL("../data/tmdb-catalog.json", import.meta.url), JSON.stringify(catalog.filter(item => String(item.id).startsWith("arabicflix:tmdb:")), null, 2) + "\n");

console.log(`Imported ${importedMovies.length} Egyptian Arabic movies and ${importedShows.length} series with ${importedShows.reduce((n, s) => n + s.videos.length, 0)} episodes.`);
console.log("Output: data/tmdb-catalog.json");
console.log("Note: this imports metadata only; it does not create or claim video streams.");
