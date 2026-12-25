const SUPPORTED_MEDIA_PATH = /\.(?:mp4|m3u8)$/i;

export function normalizeDirectStream(candidate, { allowedHosts = [] } = {}) {
  if (!candidate || candidate.authorized !== true || candidate.verificationStatus !== "verified") return null;
  if (typeof candidate.url !== "string") return null;
  let parsed;
  try { parsed = new URL(candidate.url); } catch { return null; }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) return null;
  if (!SUPPORTED_MEDIA_PATH.test(parsed.pathname)) return null;
  const hostAllowed = allowedHosts.some(host => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`));
  if (!hostAllowed) return null;
  const stream = { url: parsed.toString(), name: candidate.name || "Verified source", description: candidate.description || "Authorized direct media stream" };
  if (candidate.behaviorHints && typeof candidate.behaviorHints === "object") stream.behaviorHints = candidate.behaviorHints;
  return stream;
}

async function resolveWithTimeout(provider, context, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      provider.resolve(context),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("Provider timeout")), timeoutMs); })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function resolveProviderStreams(providers, context, { timeoutMs = 4500 } = {}) {
  const groups = await Promise.all(providers.filter(provider => provider?.enabled && typeof provider.resolve === "function").map(async provider => {
    try {
      const result = await resolveWithTimeout(provider, context, timeoutMs);
      return Array.isArray(result) ? result : [];
    } catch {
      return [];
    }
  }));
  return groups.flat();
}