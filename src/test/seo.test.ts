import { describe, expect, it } from "vitest";
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-content";
import {
  ORG_ID,
  demoPageJsonLd,
  professionalServiceJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";
import { STATIC_PAGES, buildSitemap } from "@/routes/sitemap[.]xml";
import { buildRobots } from "@/routes/robots[.]txt";
import { canonicalHostRedirect } from "@/server";
import type { PostSummary } from "@/lib/sanity";

const meta = (head: ReturnType<typeof pageHead>, key: string) =>
  (head.meta as { name?: string; property?: string; content?: string }[]).find(
    (m) => ("name" in m && m.name === key) || ("property" in m && m.property === key),
  );

describe("pageHead", () => {
  const head = pageHead({ title: "T", description: "D", path: "/blog" });

  it("sets canonical, og:url and a default preview image from SITE_URL", () => {
    expect(head.links).toEqual([{ rel: "canonical", href: `${SITE_URL}/blog` }]);
    expect(meta(head, "og:url")).toMatchObject({ content: `${SITE_URL}/blog` });
    expect(meta(head, "og:image")).toMatchObject({ content: DEFAULT_OG_IMAGE.url });
    expect(meta(head, "twitter:image")).toMatchObject({ content: DEFAULT_OG_IMAGE.url });
    expect(meta(head, "og:locale")).toMatchObject({ content: "en_KE" });
  });

  it("is indexable by default and noindex when asked", () => {
    expect(meta(head, "robots")?.content).toMatch(/^index, follow/);
    const hidden = pageHead({ title: "T", description: "D", path: "/x", noindex: true });
    expect(meta(hidden, "robots")?.content).toBe("noindex, follow");
  });

  it("has exactly one title and one description", () => {
    expect(head.meta.filter((m) => "title" in m)).toHaveLength(1);
    expect(head.meta.filter((m) => "name" in m && m.name === "description")).toHaveLength(1);
  });
});

describe("JSON-LD graph", () => {
  it("links business, website and demo pages by @id", () => {
    expect(professionalServiceJsonLd()["@id"]).toBe(ORG_ID);
    expect(websiteJsonLd().publisher).toEqual({ "@id": ORG_ID });
    const demo = demoPageJsonLd({ name: "X", path: "/demo/x", description: "d", image: "i" });
    expect(demo["@type"]).toBe("WebPage");
    expect(demo.publisher).toEqual({ "@id": ORG_ID });
  });

  it("builds absolute breadcrumb urls", () => {
    const ld = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]);
    expect(ld.itemListElement.map((i) => i.item)).toEqual([`${SITE_URL}/`, `${SITE_URL}/blog`]);
  });
});

describe("sitemap and robots", () => {
  const post = (slug: string, extra: Partial<PostSummary> = {}): PostSummary => ({
    title: slug,
    slug,
    excerpt: "",
    publishedAt: "2026-11-20T08:00:00Z",
    ...extra,
  });

  it("lists static pages and posts, but never /social/, redirects or noindexed posts", () => {
    const xml = buildSitemap([
      post("a", { updatedAt: "2026-11-22T08:00:00Z" }),
      post("b", { noIndex: true }),
    ]);
    for (const [path] of STATIC_PAGES) expect(xml).toContain(`<loc>${SITE_URL}${path}</loc>`);
    expect(xml).toContain(`<loc>${SITE_URL}/blog/a</loc><lastmod>2026-11-22</lastmod>`);
    expect(xml).not.toContain("/blog/b<");
    expect(xml).not.toMatch(/\/social\/|\/guides|morning-brew|fern-and-fringe|\/api\//);
  });

  it("points robots.txt at the sitemap on SITE_URL and keeps /social/ crawlable", () => {
    const txt = buildRobots();
    expect(txt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(txt).not.toContain("Disallow: /social");
  });
});

describe("canonical host redirect", () => {
  it("does nothing on the canonical host", () => {
    expect(canonicalHostRedirect(new Request(`${SITE_URL}/blog`))).toBeNull();
  });

  it("sends www. to the canonical host, keeping path and query", () => {
    const host = new URL(SITE_URL).hostname;
    const res = canonicalHostRedirect(new Request(`https://www.${host}/blog?x=1`));
    expect(res?.status).toBe(301);
    expect(res?.headers.get("location")).toBe(`${SITE_URL}/blog?x=1`);
  });

  it("ignores unrelated hosts (preview builds, localhost)", () => {
    expect(
      canonicalHostRedirect(new Request("https://abc123-signpost-studio.example.workers.dev/")),
    ).toBeNull();
  });
});
