import catalog from "../data/catalog.json" with { type: "json" };

export function getCatalog(type, catalogId) {
  const expected = type === "movie" ? "arabicflix-movies" : "arabicflix-series";
  if (catalogId !== expected) return [];
  return catalog.filter(item => item.type === type).map(toMetaPreview);
}

export function getMeta(type, id) {
  const item = catalog.find(entry => entry.type === type && entry.id === id);
  return item ? { ...toMetaPreview(item), posterShape: "poster" } : null;
}

export function getStreams(type, id) {
  const item = catalog.find(entry => entry.type === type && entry.id === id);
  if (!item || item.type !== type || !item.youtubeId) return [];
  // ytId uses Stremio's built-in YouTube playback integration.
  // Only add IDs from channels/videos whose rights and official status are verified.
  return [{
    ytId: item.youtubeId,
    name: "Official YouTube source",
    description: "Playback through the official YouTube player"
  }];
}

function toMetaPreview(item) {
  const { id, type, name, poster, description, releaseInfo, genres } = item;
  return { id, type, name, poster, description, releaseInfo, genres };
}
