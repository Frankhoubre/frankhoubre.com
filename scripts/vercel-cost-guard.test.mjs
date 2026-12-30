import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();

function* walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walkFiles(full, exts);
    else if (exts.test(entry.name)) yield full;
  }
}

test("next.config.ts disables AVIF and sets minimumCacheTTL", () => {
  const cfg = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  assert.ok(!cfg.includes("image/avif"), "Do not enable image/avif in next.config.ts");
  assert.ok(cfg.includes("minimumCacheTTL"), "Keep minimumCacheTTL configured");
});

test("src/proxy.ts does not record per-request ai_crawler events", () => {
  const proxy = fs.readFileSync(path.join(ROOT, "src/proxy.ts"), "utf8");
  assert.ok(!proxy.includes('event: "ai_crawler"'), "proxy.ts must not record ai_crawler events");
  assert.ok(!proxy.includes("ai_crawler_hit"), "proxy.ts must not emit ai_crawler_hit");
});

test("content routes keep ISR revalidate >= 86400 (news-sitemap >= 3600)", () => {
  const violations = [];
  for (const file of walkFiles(path.join(ROOT, "src/app"), /\.(ts|tsx)$/)) {
    const rel = path.relative(ROOT, file);
    const src = fs.readFileSync(file, "utf8");
    const match = src.match(/export\s+const\s+revalidate\s*=\s*(\d+)/);
    if (!match) continue;
    const val = Number(match[1]);
    const min = rel === "src/app/news-sitemap.xml/route.ts" ? 3600 : 86400;
    if (val < min) violations.push(`${rel}: revalidate=${val} (< ${min})`);
  }
  assert.deepEqual(violations, []);
});

test("robots.ts disallows Bytespider and YisouSpider and preserves key bots", () => {
  const robots = fs.readFileSync(path.join(ROOT, "src/app/robots.ts"), "utf8");
  assert.match(robots, /userAgent:\s*"Bytespider"[\s\S]*?disallow:\s*"\/"/);
  assert.match(robots, /userAgent:\s*"YisouSpider"[\s\S]*?disallow:\s*"\/"/);
  for (const kept of ["CCBot", "AhrefsBot", "meta-webindexer", "Googlebot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"]) {
    assert.doesNotMatch(robots, new RegExp(`userAgent:\\s*"${kept}"[\\s\\S]{0,80}disallow:\\s*"/"`));
  }
});

test("no heavy PNG (> 500 KB) remains inside public/images/", () => {
  const big = [];
  for (const file of walkFiles(path.join(ROOT, "public/images"), /\.png$/i)) {
    const sz = fs.statSync(file).size;
    if (sz > 500_000) big.push(`${path.relative(ROOT, file)} (${Math.round(sz / 1024)} KB)`);
  }
  assert.deepEqual(big, []);
});
