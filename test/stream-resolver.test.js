import test from "node:test";
import assert from "node:assert/strict";
import { normalizeDirectStream, resolveProviderStreams } from "../src/stream-resolver.js";

const approved = { authorized: true, verificationStatus: "verified", allowedHosts: ["storage.googleapis.com"] };

test("accepts an authorized HTTPS MP4 from an allowed host", () => {
  const stream = normalizeDirectStream({ ...approved, url: "https://storage.googleapis.com/media/sample.mp4", name: "Test MP4" }, { allowedHosts: approved.allowedHosts });
  assert.equal(stream.url, "https://storage.googleapis.com/media/sample.mp4");
  assert.equal(stream.name, "Test MP4");
});

test("accepts an authorized HTTPS HLS playlist from an allowed host", () => {
  const stream = normalizeDirectStream({ ...approved, url: "https://storage.googleapis.com/media/master.m3u8" }, { allowedHosts: approved.allowedHosts });
  assert.match(stream.url, /\.m3u8$/);
});

test("rejects HTTP, watch pages, unknown extensions, and unapproved hosts", () => {
  assert.equal(normalizeDirectStream({ ...approved, url: "http://storage.googleapis.com/a.mp4" }, { allowedHosts: approved.allowedHosts }), null);
  assert.equal(normalizeDirectStream({ ...approved, url: "https://storage.googleapis.com/watch/123" }, { allowedHosts: approved.allowedHosts }), null);
  assert.equal(normalizeDirectStream({ ...approved, url: "https://evil.example/a.mp4" }, { allowedHosts: approved.allowedHosts }), null);
});

test("rejects candidates without explicit authorization and verification", () => {
  assert.equal(normalizeDirectStream({ url: "https://storage.googleapis.com/a.mp4" }, { allowedHosts: approved.allowedHosts }), null);
  assert.equal(normalizeDirectStream({ ...approved, verificationStatus: "pending", url: "https://storage.googleapis.com/a.mp4" }, { allowedHosts: approved.allowedHosts }), null);
});

test("isolates provider errors and returns other provider results", async () => {
  const result = await resolveProviderStreams([
    { enabled: true, resolve: async () => { throw new Error("failed"); } },
    { enabled: true, resolve: async () => [{ id: "ok" }] },
    { enabled: false, resolve: async () => [{ id: "disabled" }] }
  ]);
  assert.deepEqual(result, [{ id: "ok" }]);
});