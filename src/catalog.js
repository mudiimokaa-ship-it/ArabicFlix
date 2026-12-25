import baseCatalog from "../data/catalog.json" with { type: "json" };
import tmdbCatalog from "../data/tmdb-catalog.json" with { type: "json" };
import { normalizeDirectStream } from "./stream-resolver.js";

const catalog = [...baseCatalog, ...tmdbCatalog];
const directStreamAllowedHosts = (process.env.DIRECT_STREAM_ALLOWED_HOSTS || "")
  .split(",").map(host => host.trim().toLowerCase()).filter(Boolean);

export function getCatalog(type, catalogId) {
  const expected = type === "movie" ? "arabicflix-movies" : "arabicflix-series";
  if (catalogId !== expected) return [];
  return catalog.filter(item => item.type === type).map(toMetaPreview);
}

export function getMeta(type, id) {
  const item = catalog.find(entry => entry.type === type && entry.id === id);
  if (!item) return null;
  const meta = { ...toMetaPreview(item), posterShape: "poster" };
  if (item.type === "series") {
    meta.videos = (item.videos || []).map(video => {
      const streams = getPlayableStreams(video);
      return {
        id: video.id, title: video.title, season: video.season,
        episode: video.episode, thumbnail: video.thumbnail,
        ...(streams.length ? { streams, available: true } : {})
      };
    });
  }
  return meta;
}

export function getStreams(type, id) {
  if (type === "movie") {
    const movie = catalog.find(item => item.type === "movie" && item.id === id);
    return movie ? getPlayableStreams(movie) : [];
  }
  if (type === "series") {
    for (const series of catalog.filter(item => item.type === "series")) {
      const videos = series.videos || [];
      let episode = videos.find(video => video.id === id);
      if (!episode && id.startsWith(series.id + ":")) {
        const [, season, number] = id.slice(series.id.length + 1).split(":");
        episode = videos.find(video => String(video.season) === season && String(video.episode) === number);
      }
      if (!episode && id === series.id && videos.length === 1) episode = videos[0];
      if (episode) return getPlayableStreams(episode);
    }
  }
  return [];
}

function getPlayableStreams(item) {
  const streams = [];
  if (item.youtubeId) streams.push({ ytId: item.youtubeId, name: "YouTube", description: item.sourceName || "YouTube video" });
  for (const candidate of item.directStreams || []) {
    const stream = normalizeDirectStream(candidate, { allowedHosts: directStreamAllowedHosts });
    if (stream) streams.push(stream);
  }
  return streams;
}

function toMetaPreview(item) {
  const { id, type, name, poster, description, releaseInfo, genres } = item;
  return { id, type, name, poster, description, releaseInfo, genres };
}