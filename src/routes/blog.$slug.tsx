import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { PortableText } from "@/components/site/PortableText";
import { WHATSAPP_URL } from "@/lib/contact-details";
import { SITE_URL } from "@/lib/site-content";
import { formatPostDate, getPost, imageUrl, readingMinutes, wordCount } from "@/lib/sanity";
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { ORG_ID, WEBSITE_ID, publisherLd } from "@/lib/structured-data";
import { PostCard } from "@/components/site/PostCard";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: g, params }) => {
    if (!g) return {};
    // Optional SEO fields set per post in Sanity Studio; fall back to the post's own title/excerpt.
    const title = g.seoTitle || `${g.title} | Signpost Studio`;
    const description = g.seoDescription || g.excerpt;
    const path = `/blog/${params.slug}`;
    const url = `${SITE_URL}${path}`;
    const ogImage = g.image ? imageUrl(g.image.url, 1200, 630) : undefined;
    const article = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: g.title,
      description,
      datePublished: g.publishedAt,
      dateModified: g._updatedAt,
      inLanguage: "en-KE",
      wordCount: wordCount(g.body),
      ...(g.image
        ? {
            image: [
              imageUrl(g.image.url, 1200, 630),
              imageUrl(g.image.url, 1200, 900),
              imageUrl(g.image.url, 1200, 1200),
            ],
          }
        : { image: [DEFAULT_OG_IMAGE.url] }),
      ...(g.category ? { articleSection: g.category } : {}),
      keywords: ["website design Kenya", g.category ?? "websites"].join(", "),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": WEBSITE_ID },
      author: { "@type": "Organization", "@id": ORG_ID, name: "Signpost Studio", url: SITE_URL },
      publisher: publisherLd(),
    };
    return {
      ...pageHead({
        title,
        description,
        path,
        type: "article",
        noindex: g.noIndex === true,
        ...(ogImage ? { image: { url: ogImage, alt: g.image!.alt || g.title } } : {}),
        extra: [
          { property: "article:published_time", content: g.publishedAt },
          { property: "article:modified_time", content: g._updatedAt },
          ...(g.category ? [{ property: "article:section", content: g.category }] : []),
        ],
      }),
      scripts: [
        jsonLdScript(article),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: g.title, path },
          ]),
        ),
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const g = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="px-5 pb-24 pt-10 md:pt-16">
        <article className="mx-auto max-w-[44rem]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-signal-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All posts
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {g.category && (
              <span className="rounded-full bg-accent px-2.5 py-1 text-signal-text">
                {g.category}
              </span>
            )}
            <span>{formatPostDate(g.publishedAt)}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {readingMinutes(g.body)} min read
            </span>
          </div>
          <h1 className="mt-4 text-[2.3rem] leading-[1.06] sm:text-5xl">{g.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{g.excerpt}</p>

          {g.image && (
            <figure className="mt-10">
              <img
                src={imageUrl(g.image.url, 1400, 788)}
                srcSet={`${imageUrl(g.image.url, 700, 394)} 700w, ${imageUrl(g.image.url, 1400, 788)} 1400w`}
                sizes="(min-width: 768px) 704px, 100vw"
                alt={g.image.alt || g.title}
                width={1400}
                height={788}
                fetchPriority="high"
                className="aspect-[16/9] w-full rounded-3xl object-cover shadow-card"
              />
            </figure>
          )}

          <div className="mt-10 text-[1.07rem] leading-[1.8] text-foreground/90">
            <PortableText value={g.body ?? []} />
          </div>

          <aside className="mt-16 rounded-3xl bg-foreground p-8 text-background md:p-10">
            <h2 className="text-3xl leading-tight text-background">
              Want a website that does this for you?
            </h2>
            <p className="mt-3 text-background/75">
              Signpost Studio builds fast, Google-ready business websites across Kenya, from KSh
              13,000, live in about 7 days.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="signal" size="xl">
                <a href="/#contact">
                  Get a free quote <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="xl"
                className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon aria-hidden="true" /> WhatsApp me
                </a>
              </Button>
            </div>
          </aside>
        </article>

        {g.related.length > 0 && (
          <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-6xl">
            <h2 id="related-heading" className="text-3xl text-foreground sm:text-4xl">
              Keep reading
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {g.related.map((r) => (
                <li key={r.slug}>
                  <PostCard post={r} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
