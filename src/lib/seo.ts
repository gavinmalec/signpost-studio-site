import { SITE_NAME, SITE_URL } from "./site-content";

/** Preview image used by pages that have no picture of their own (1200 x 630). */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og/signpost-studio.jpg`,
  alt: "Signpost Studio: website design in Kenya that brings you customers",
  width: 1200,
  height: 630,
};

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

interface PageSeo {
  title: string;
  description: string;
  /** Path of the page, e.g. "/blog". Used for canonical and og:url. */
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  type?: "website" | "article";
  /** Keep the page out of search results (it is still crawled and its links followed). */
  noindex?: boolean;
  /** Extra meta tags, e.g. article:published_time. */
  extra?: { property?: string; name?: string; content: string }[];
}

/**
 * Every SEO tag a page needs, built the same way on every route: title, description,
 * canonical, Open Graph, Twitter card and robots. Pages pass only what differs.
 */
export function pageHead({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  extra = [],
}: PageSeo) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: noindex
          ? "noindex, follow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_KE" },
      { property: "og:image", content: image.url },
      { property: "og:image:width", content: String(image.width ?? 1200) },
      { property: "og:image:height", content: String(image.height ?? 630) },
      { property: "og:image:alt", content: image.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image.url },
      { name: "twitter:image:alt", content: image.alt },
      ...extra,
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const jsonLdScript = (data: unknown) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});

/** Home > ... > page trail for Google's breadcrumb rich result. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}
