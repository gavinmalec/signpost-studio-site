import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-content";

/**
 * Built from SITE_URL so the sitemap address follows the domain switch automatically.
 * /social/ is NOT disallowed here on purpose: Instagram/Facebook fetch those poster images for
 * scheduled posts, and Google must be able to fetch them to see their noindex header
 * (X-Robots-Tag in public/_headers), which is what keeps them out of search.
 */
export function buildRobots(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildRobots(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
