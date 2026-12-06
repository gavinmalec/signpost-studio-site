import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { formatPostDate, imageUrl, type PostSummary } from "@/lib/sanity";
import { cn } from "@/lib/utils";

/** Blog post preview card with cover photo. `featured` makes a wide hero card. */
export function PostCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className={cn(
        "group flex h-full overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card",
        featured ? "flex-col md:grid md:grid-cols-[1.15fr_1fr]" : "flex-col",
      )}
    >
      {post.image && (
        <div
          className={cn(
            "overflow-hidden bg-surface",
            featured ? "aspect-[16/10] md:aspect-auto" : "aspect-[16/10]",
          )}
        >
          <img
            src={imageUrl(post.image.url, featured ? 1100 : 700, featured ? 700 : 440)}
            alt={post.image.alt || post.title}
            width={featured ? 1100 : 700}
            height={featured ? 700 : 440}
            loading={featured ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div
        className={cn("flex flex-1 flex-col", featured ? "p-7 md:p-10 md:justify-center" : "p-6")}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {post.category && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-signal-text">
              {post.category}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatPostDate(post.publishedAt)}
          </span>
        </div>
        <h2
          className={cn(
            "mt-4 leading-snug text-foreground group-hover:text-signal-text",
            featured ? "text-3xl md:text-4xl" : "text-xl",
          )}
        >
          {post.title}
        </h2>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
          Read post
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
