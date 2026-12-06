import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { PostCard } from "@/components/site/PostCard";
import { imageUrl, getPosts } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site-content";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { WEBSITE_ID, publisherLd } from "@/lib/structured-data";

const TITLE = "Website Design Blog for Kenyan Businesses | Signpost Studio";
const DESCRIPTION =
  "Practical tips on website costs in Kenya, Google Maps, SEO, domains and winning more customers online. From Signpost Studio, web designers in Kenya.";

export const Route = createFileRoute("/blog/")({
  loader: () => getPosts(),
  head: ({ loaderData }) => {
    const first = loaderData?.[0]?.image;
    const blogLd = {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Signpost Studio Blog",
      url: `${SITE_URL}/blog`,
      description: DESCRIPTION,
      inLanguage: "en-KE",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: publisherLd(),
      blogPost: (loaderData ?? []).map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: p.publishedAt,
        ...(p.image ? { image: imageUrl(p.image.url, 1200, 630) } : {}),
      })),
    };
    return {
      ...pageHead({
        title: TITLE,
        description: DESCRIPTION,
        path: "/blog",
        ...(first ? { image: { url: imageUrl(first.url, 1200, 630), alt: first.alt } } : {}),
      }),
      scripts: [
        jsonLdScript(blogLd),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ),
      ],
    };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const posts = Route.useLoaderData();
  const [featured, ...rest] = posts;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:pt-20">
        <p className="eyebrow-badge mb-5">
          <span className="sign-right inline-block h-3 w-5 bg-highlight" aria-hidden="true" />
          Blog
        </p>
        <h1 className="max-w-3xl text-[2.4rem] leading-[1.04] sm:text-6xl">
          Website tips for Kenyan businesses
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Straight answers on what websites cost in Kenya, how to get found on Google and how to win
          more customers online. No jargon.
        </p>

        {posts.length === 0 ? (
          <p className="mt-16 text-muted-foreground">New posts are on the way. Check back soon.</p>
        ) : (
          <>
            {featured && (
              <div className="mt-14">
                <PostCard post={featured} featured />
              </div>
            )}
            {rest.length > 0 && (
              <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
