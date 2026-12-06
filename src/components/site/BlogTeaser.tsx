import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { PostSummary } from "@/lib/sanity";
import { PostCard } from "./PostCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Latest blog posts on the homepage: internal links help Google find and rank them. */
export function BlogTeaser({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section id="blog" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="From the blog"
          title="Website tips for Kenyan businesses"
          subtitle="Plain-English advice on website costs, Google and getting more customers online."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 80} className="h-full">
                <PostCard post={p} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-semibold text-foreground underline decoration-highlight decoration-2 underline-offset-4 hover:text-signal-text"
          >
            See all posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
