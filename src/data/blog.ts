import { posts as fallback } from "./site";

// Pulls the latest Naver blog posts at build time, so a new blog post shows up
// on the site at the next build. Falls back to the hand-written posts if the
// feed is down or changes shape.
// ponytail: regex over Naver's RSS, swap for an XML parser if the feed format drifts.
const FEED = "https://rss.blog.naver.com/blendenglish.xml";

const field = (item: string, tag: string) =>
  item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`))?.[1].trim() ?? "";

const strip = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);

const ymd = (date: string) => {
  const d = new Date(date);
  return isNaN(+d) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
};

type Post = (typeof fallback)[number] | {
  href: string; date: string; titleKo: string; titleEn: string;
  image: string; altKo: string; altEn: string; dekKo: string; dekEn: string;
};

export async function latestPosts(limit = 8): Promise<Post[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`feed ${res.status}`);
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);

    const fresh = items
      .map((item) => {
        const description = field(item, "description");
        // Feed photos are never used: they can show students' faces. Live posts reuse a
        // hand-picked photo when one exists for that post, otherwise render without one.
        const href = field(item, "guid") || field(item, "link");
        const known = fallback.find((p) => p.href === href);
        const title = strip(field(item, "title"));
        // No English in the feed: the EN toggle shows the Korean title for live posts.
        return {
          href,
          date: ymd(field(item, "pubDate")),
          titleKo: title,
          titleEn: title,
          image: known?.image ?? "",
          altKo: known?.altKo ?? "",
          altEn: known?.altEn ?? "",
          dekKo: clip(strip(description), 60),
          dekEn: clip(strip(description), 60),
        };
      })
      .filter((p) => p.href && p.titleKo)
      .slice(0, limit);

    return fresh.length ? fresh : [...fallback];
  } catch (error) {
    console.warn(`[blog] Naver feed unavailable, using fallback posts: ${error}`);
    return [...fallback];
  }
}
