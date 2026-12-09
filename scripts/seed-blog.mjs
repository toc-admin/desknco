/**
 * Seed 3 postojećih Desk&Co članaka (content/blog-data.ts) u Supabase `articles`
 * sa site='desknco' — čisti PostgREST (bez supabase-js, radi na Node 20).
 *
 * Pokretanje: SUPABASE_SERVICE_ROLE_KEY=... node scripts/seed-blog.mjs
 */
import { marked } from "marked";
import { readFileSync } from "node:fs";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://vlwjarfujykmkcvfvlep.supabase.co";
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!key) {
  console.error("Nedostaje SUPABASE_SERVICE_ROLE_KEY env varijabla.");
  process.exit(1);
}

const src = readFileSync(new URL("../content/blog-data.ts", import.meta.url), "utf8");

const postBlocks = src.split(/\{\s*id:/).slice(1);
const posts = postBlocks
  .map((block) => {
    const get = (re) => block.match(re)?.[1]?.trim();
    const content = block.match(/content:\s*`([\s\S]*?)`\s*,/)?.[1] ?? "";
    return {
      slug: get(/slug:\s*"([^"]+)"/),
      title: get(/title:\s*"([^"]+)"/),
      excerpt: get(/excerpt:\s*\n?\s*"([^"]+)"/) ?? get(/excerpt:\s*"([^"]+)"/),
      content,
      date: get(/date:\s*"([^"]+)"/),
      category: get(/category:\s*"([^"]+)"/),
    };
  })
  .filter((p) => p.slug && p.title);

console.log(`Pronađeno ${posts.length} članaka za seed.`);

for (const post of posts) {
  const html = marked.parse(post.content, { async: false });
  const row = {
    site: "desknco",
    slug: post.slug,
    status: "published",
    published_at: post.date ? new Date(post.date).toISOString() : new Date().toISOString(),
    title: post.title,
    title_hr: post.title,
    excerpt: post.excerpt ?? "",
    excerpt_hr: post.excerpt ?? "",
    content: html,
    content_hr: html,
    meta_title_hr: post.title,
    meta_description_hr: post.excerpt ?? "",
  };

  const res = await fetch(
    `${url}/rest/v1/articles?on_conflict=slug,site`,
    {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(row),
    }
  );

  if (!res.ok) {
    console.error(`✗ ${post.slug}: ${res.status} ${await res.text()}`);
  } else {
    console.log(`✓ ${post.slug}`);
  }
}
