// IndexNow: tells Bing, Yandex, Seznam, Naver and the other IndexNow engines about new or changed URLs
// right away instead of waiting for them to re-read the sitemap. Google does not use IndexNow.
//
// The key file is /0ea71d781c4b4baca0127efe0bffa01c.txt at the site root (it must contain only the key).
//
//   GET /api/indexnow            blog posts published or edited in the last 25 hours (run daily by the Vercel cron in vercel.json)
//   GET /api/indexnow?hours=72   same, with a longer window (max 720)
//   GET /api/indexnow?all=1      every URL in the sitemap (use once, or after a big site change)
//
// The daily run only re-sends recently published posts, so it is open. ?all=1 sends every URL, so it needs
// ?secret=<secret> (its SHA-256 is ALL_SECRET_SHA256 below) or, if the CRON_SECRET environment variable is set,
// that value. When CRON_SECRET is set, every request must carry it ("Authorization: Bearer <secret>", which
// Vercel's cron sends by itself, or ?secret=<secret>).
import { createHash } from "node:crypto";
import { BLOG_LANGS, SITE, prefix } from "../site-src/layout.mjs";
import PAGES from "../site-src/pages.gen.mjs";
import { rest } from "../site-src/supa.mjs";

export const KEY = "0ea71d781c4b4baca0127efe0bffa01c";
const HOST = new URL(SITE).host;
const ALL_SECRET_SHA256 = "26bda9368f6eb1ad6982abfefc30f63b1ec52b5bd7e5ec21f84d4c98602ba773";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const postUrl = (p) => `${SITE}${prefix(p.lang)}/blog/${p.slug}`;

async function recentUrls(hours) {
  const since = new Date(Date.now() - hours * 3600e3).toISOString();
  const q = `posts?select=lang,slug,updated_at,published_at&status=eq.published&or=(published_at.gte.${since},updated_at.gte.${since})&limit=5000`;
  const posts = await rest(q);
  const urls = posts.map(postUrl);
  // A new post also changes the blog list page of its language.
  for (const l of new Set(posts.map((p) => p.lang))) urls.push(`${SITE}${prefix(l)}/blog`);
  return urls;
}

async function allUrls() {
  const urls = PAGES.map((p) => SITE + p.path);
  const posts = await rest("posts?select=lang,slug&status=eq.published&limit=5000");
  urls.push(...posts.map(postUrl));
  const langs = new Set(["en", ...posts.map((p) => p.lang)]);
  urls.push(...BLOG_LANGS.filter((l) => langs.has(l)).map((l) => `${SITE}${prefix(l)}/blog`));
  return urls;
}

export async function submit(urls) {
  const list = [...new Set(urls)].filter((u) => u.startsWith(SITE + "/") || u === SITE);
  const results = [];
  // The protocol accepts up to 10,000 URLs per request.
  for (let i = 0; i < list.length; i += 10000) {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: list.slice(i, i + 10000) }),
    });
    results.push({ status: r.status, body: (await r.text()).slice(0, 300) });
  }
  return { submitted: list.length, results, urls: list };
}

export default async function handler(req, res) {
  const u = new URL(req.url, "http://x");
  const secret = process.env.CRON_SECRET;
  const given = u.searchParams.get("secret") || "";
  const envOk = secret && (req.headers.authorization === `Bearer ${secret}` || given === secret);
  const hashOk = createHash("sha256").update(given).digest("hex") === ALL_SECRET_SHA256;
  if (secret && !envOk && !hashOk) return res.status(401).json({ error: "unauthorized" });
  if (u.searchParams.get("all") && !envOk && !hashOk) return res.status(401).json({ error: "?all=1 needs ?secret=" });
  res.setHeader("Cache-Control", "no-store");
  try {
    const hours = Math.min(Math.max(Number(u.searchParams.get("hours")) || 25, 1), 720);
    const urls = u.searchParams.get("all") ? await allUrls() : await recentUrls(hours);
    if (!urls.length) return res.status(200).json({ submitted: 0, note: `no posts published or edited in the last ${hours} hours` });
    const out = await submit(urls);
    console.log("IndexNow", out.submitted, JSON.stringify(out.results));
    const ok = out.results.every((r) => r.status === 200 || r.status === 202);
    res.status(ok ? 200 : 502).json(out);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
}
