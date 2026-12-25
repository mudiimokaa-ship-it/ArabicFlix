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

function toMetaPreview(item) {
  const { id, type, name, poster, description, releaseInfo, genres } = item;
  return { id, type, name, poster, description, releaseInfo, genres };
}
