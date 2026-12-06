import { createFileRoute } from "@tanstack/react-router";
import { getPosts, imageUrl, type PostSummary } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site-content";

/**
 * Pages listed for Google. Only real, indexable pages: never /social/ (hidden poster images for
 * the social scheduler), redirects (/guides, old demo names) or the enquiry API.
 */
export const STATIC_PAGES: [path: string, priority: string, changefreq: string][] = [
  ["/", "1.0", "weekly"],
  ["/blog", "0.8", "weekly"],
  ["/demo/kahawa-coffee-cafe", "0.6", "monthly"],
  ["/demo/ridge-plumbing", "0.6", "monthly"],
  ["/demo/she-hair-salon", "0.6", "monthly"],
  ["/privacy", "0.2", "yearly"],
  ["/terms", "0.2", "yearly"],
];

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const day = (iso: string) => iso.slice(0, 10);

export function buildSitemap(posts: PostSummary[]): string {
  const indexable = posts.filter((p) => p.noIndex !== true);
  const newest = indexable
    .map((p) => p.updatedAt ?? p.publishedAt)
    .sort()
    .at(-1);
  const urls = [
    ...STATIC_PAGES.map(([path, priority, changefreq]) => {
      const lastmod = path === "/blog" && newest ? `<lastmod>${day(newest)}</lastmod>` : "";
      return `<url><loc>${SITE_URL}${path}</loc>${lastmod}<changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
    }),
    ...indexable.map((p) => {
      const image = p.image
        ? `<image:image><image:loc>${xmlEscape(imageUrl(p.image.url, 1200))}</image:loc></image:image>`
        : "";
      return `<url><loc>${SITE_URL}/blog/${xmlEscape(p.slug)}</loc><lastmod>${day(p.updatedAt ?? p.publishedAt)}</lastmod><priority>0.7</priority>${image}</url>`;
    }),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
}

/** Sitemap built on request, so blog posts published in Sanity are listed (with their photos) automatically. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const posts = await getPosts().catch(() => []);
        return new Response(buildSitemap(posts), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
