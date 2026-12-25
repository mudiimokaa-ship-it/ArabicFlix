import catalog from "../data/catalog.json" with { type: "json" };

export function getCatalog(type, catalogId) {
  const expected = type === "movie" ? "arabicflix-movies" : "arabicflix-series";
  if (catalogId !== expected) return [];
  return catalog.filter(item => item.type === type).map(toMetaPreview);
}

export function getMeta(type, id) {
  const item = catalog.find(entry => entry.type === type && entry.id === id);
  if (!item) return null;

  const meta = {
    ...toMetaPreview(item),
    posterShape: "poster"
  };

  if (item.type === "series") {
    meta.videos = (item.videos || []).map(({ id, title, season, episode, thumbnail }) => ({
      id, title, season, episode, thumbnail
    }));
  }

  return meta;
}

export function getStreams(type, id) {
  if (type === "movie") {
    const movie = catalog.find(item => item.type === "movie" && item.id === id);
    if (!movie?.youtubeId) return [];
    return [{
      ytId: movie.youtubeId,
      name: "YouTube",
      description: movie.sourceName || "Official YouTube source"
    }];
  }

  if (type === "series") {
    for (const series of catalog.filter(item => item.type === "series")) {
      const episode = (series.videos || []).find(video => video.id === id);
      if (episode?.youtubeId) {
        return [{
          ytId: episode.youtubeId,
          name: "YouTube",
          description: episode.sourceName || "Official YouTube source"
        }];
      }
    }
  }

  return [];
}

function toMetaPreview(item) {
  const { id, type, name, poster, description, releaseInfo, genres } = item;
  return { id, type, name, poster, description, releaseInfo, genres };
}
