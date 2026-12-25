import { createRequire } from "node:module";
import { getCatalog, getMeta, getStreams } from "./catalog.js";

const require = createRequire(import.meta.url);
const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
  id: "org.arabicflix.catalog",
  version: "1.1.0",
  name: "ArabicFlix",
  description: "Discover Arabic movies and series from authorized sources.",
  resources: ["catalog", "meta", "stream"],
  types: ["movie", "series"],
  catalogs: [
    { type: "movie", id: "arabicflix-movies", name: "Arabic Movies" },
    { type: "series", id: "arabicflix-series", name: "Arabic Series" }
  ],
  idPrefixes: ["arabicflix:"]
};

const builder = new addonBuilder(manifest);
builder.defineCatalogHandler(({ type, id }) => ({ metas: getCatalog(type, id) }));
builder.defineMetaHandler(({ type, id }) => ({ meta: getMeta(type, id) }));
builder.defineStreamHandler(({ type, id }) => ({ streams: getStreams(type, id) }));

const port = Number(process.env.PORT || 7000);
serveHTTP(builder.getInterface(), { port });
console.log(`ArabicFlix add-on listening on port ${port}`);
