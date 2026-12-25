import { createRequire } from "node:module";
import { getCatalog, getMeta } from "./catalog.js";

// stremio-addon-sdk is CommonJS; load it through Node's CommonJS bridge
// to avoid ESM named-export interop errors on Render.
const require = createRequire(import.meta.url);
const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
  id: "org.arabicflix.catalog",
  version: "1.0.0",
  name: "ArabicFlix",
  description: "Arabic movies and series from authorized sources.",
  resources: ["catalog", "meta"],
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

const port = Number(process.env.PORT || 7000);
serveHTTP(builder.getInterface(), { port });
console.log(`ArabicFlix add-on listening on port ${port}`);
