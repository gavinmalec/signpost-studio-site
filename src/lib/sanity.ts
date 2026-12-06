/**
 * Read-only access to the Signpost Studio content in Sanity (project "signpost studio").
 * The dataset is public-read, so no token is needed (or allowed) in the website.
 * Editing happens in the private Studio, never from this site.
 */
export const SANITY = {
  projectId: "y5n3wwv6",
  dataset: "production",
  apiVersion: "2025-02-19",
} as const;

export const SANITY_CDN_ORIGIN = `https://${SANITY.projectId}.apicdn.sanity.io`;

export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  const url = new URL(`${SANITY_CDN_ORIGIN}/v${SANITY.apiVersion}/data/query/${SANITY.dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  for (const [key, value] of Object.entries(params))
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  const res = await fetch(url.toString(), { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Sanity request failed (${res.status})`);
  const json = (await res.json()) as { result: T };
  return json.result;
}

/* ---------------------------------- Types --------------------------------- */

export interface PtSpan {
  _type: "span";
  _key?: string;
  text: string;
  marks?: string[];
}
export interface PtTextBlock {
  _type: "block";
  _key?: string;
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children: PtSpan[];
  markDefs?: { _key: string; _type: string; href?: string }[];
}
export interface SanityImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}
export interface PtImageBlock extends SanityImage {
  _type: "image";
  _key?: string;
  caption?: string;
}
export type PtBlock = PtTextBlock | PtImageBlock;

export interface PostSummary {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category?: string;
  image?: SanityImage;
  updatedAt?: string;
  noIndex?: boolean;
}

export interface Post extends PostSummary {
  /** Optional Studio fields: title/description shown in Google, and a switch to hide a post from search. */
  seoTitle?: string;
  seoDescription?: string;
  body: PtBlock[];
  _updatedAt: string;
  related: PostSummary[];
}

/** Resized, compressed image from Sanity's image CDN. */
export function imageUrl(url: string, width: number, height?: number): string {
  const params = new URLSearchParams({
    w: String(width),
    auto: "format",
    q: "75",
    fit: height ? "crop" : "max",
  });
  if (height) params.set("h", String(height));
  return `${url}?${params.toString()}`;
}

/* --------------------------------- Queries -------------------------------- */

const IMAGE = `"url": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height`;
const SUMMARY = `title, "slug": slug.current, excerpt, publishedAt, "updatedAt": _updatedAt, noIndex, category, "image": mainImage{${IMAGE}}`;
// A post only appears once its publishedAt time has passed, so posts can be published in
// Studio ahead of time and go live on their own date (blog list, homepage teaser, sitemap, post page).
const PUBLISHED = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()`;

export const getPosts = (limit = 100) =>
  sanityFetch<PostSummary[]>(`*[${PUBLISHED}] | order(publishedAt desc)[0...${limit}]{${SUMMARY}}`);

export async function getPost(slug: string): Promise<Post | null> {
  const post = await sanityFetch<Post | null>(
    `*[${PUBLISHED} && slug.current == $slug][0]{
      ${SUMMARY}, seoTitle, seoDescription, _updatedAt,
      body[]{..., _type == "image" => {_type, _key, alt, caption, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height}},
      "related": *[${PUBLISHED} && slug.current != $slug] | order(publishedAt desc)[0...8]{${SUMMARY}}
    }`,
    { slug },
  );
  if (!post) return null;
  // Same-category posts first, then the newest, so readers (and Google) find closely linked articles.
  const sameCategory = post.related.filter((r) => r.category && r.category === post.category);
  const others = post.related.filter((r) => !sameCategory.includes(r));
  return { ...post, related: [...sameCategory, ...others].slice(0, 3) };
}

/** Number of words in the article text. */
export function wordCount(body: PtBlock[] = []): number {
  return body
    .flatMap((b) => (b._type === "block" ? b.children.map((c) => c.text) : []))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Rough reading time from the article text. */
export function readingMinutes(body: PtBlock[] = []): number {
  return Math.max(1, Math.round(wordCount(body) / 220));
}

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });
