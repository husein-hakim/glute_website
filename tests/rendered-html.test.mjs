import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished ButtMaxx landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /ButtMaxx/);
  assert.match(html, /Stop guessing/);
  assert.match(html, /HOW BUTTMAXX WORKS/);
  assert.match(html, /THE GLUTE GUIDE/);
  assert.match(html, /FAQPage/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("renders guide and privacy routes with unique content", async () => {
  const [guideResponse, privacyResponse] = await Promise.all([
    render("/guides/how-to-grow-glutes"),
    render("/privacy"),
  ]);
  assert.equal(guideResponse.status, 200);
  assert.equal(privacyResponse.status, 200);
  assert.match(await guideResponse.text(), /How to Grow Your Glutes/);
  const privacy = await privacyResponse.text();
  assert.match(privacy, /OpenAI API processing/);
  assert.match(privacy, /App Tracking Transparency/);
  assert.match(privacy, /Tenjin/);
});

test("keeps the requested standalone index and research brief", async () => {
  const [index, rootIndex, privacy, guide, workflow, brief, packageJson] = await Promise.all([
    readFile(new URL("../website/index.html", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../website/privacy/index.html", import.meta.url), "utf8"),
    readFile(new URL("../website/guides/how-to-grow-glutes/index.html", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../app.md", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.match(index, /id="download"/);
  assert.match(index, /id="guides"/);
  assert.match(index, /Privacy policy/);
  assert.match(index, /assets\/screenshots\/analysis-score\.jpg/);
  assert.match(rootIndex, /website\/index\.html/);
  assert.match(privacy, /huseinhakim30@icloud\.com/);
  assert.match(privacy, /OpenAI API processing/);
  assert.match(guide, /How to Grow Your Glutes/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /path: website/);
  assert.match(brief, /ASO research/);
  assert.match(brief, /SEO keyword research/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
