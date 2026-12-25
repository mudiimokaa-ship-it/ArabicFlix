import baseCatalog from "../data/catalog.json" with { type: "json" };\nimport tmdbCatalog from "../data/tmdb-catalog.json" with { type: "json" };\n\nconst catalog = [...baseCatalog, ...tmdbCatalog];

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
    meta.videos = (item.videos || []).map(video => ({
      id: video.id,
      title: video.title,
      season: video.season,
      episode: video.episode,
      thumbnail: video.thumbnail,
      ...(video.youtubeId ? {
        streams: [{
          ytId: video.youtubeId,
          name: "YouTube",
          description: video.sourceName || "YouTube video"
        }],
        available: true
      } : {})
    }));
  }

  return meta;
}

export function getStreams(type, id) {
  if (type === "movie") {
    const movie = catalog.find(item => item.type === "movie" && item.id === id);
    return movie?.youtubeId ? [{
      ytId: movie.youtubeId,
      name: "YouTube",
      description: movie.sourceName || "YouTube video"
    }] : [];
  }

  if (type === "series") {
    for (const series of catalog.filter(item => item.type === "series")) {
      const videos = series.videos || [];
      let episode = videos.find(video => video.id === id);

      // Fallback for clients that request a conventional parent:season:episode ID.
      if (!episode && id.startsWith(series.id + ":")) {
        const [, season, number] = id.slice(series.id.length + 1).split(":");
        episode = videos.find(video =>
          String(video.season) === season && String(video.episode) === number
        );
      }

      // If the client requests the series meta ID itself and only one episode exists,
      // return that episode's stream rather than an empty result.
      if (!episode && id === series.id && videos.length === 1) episode = videos[0];

      if (episode?.youtubeId) {
        return [{
          ytId: episode.youtubeId,
          name: "YouTube",
          description: episode.sourceName || "YouTube video"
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
