import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Areas } from "@/components/site/Areas";
import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Faq";
import { Features } from "@/components/site/Features";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Pricing } from "@/components/site/Pricing";
import { Process } from "@/components/site/Process";
import { Work } from "@/components/site/Work";
import type { PackageName } from "@/lib/pricing";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site-content";
import { jsonLdScript, pageHead } from "@/lib/seo";
import { Industries } from "@/components/site/Industries";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { BlogTeaser } from "@/components/site/BlogTeaser";
import { getPosts } from "@/lib/sanity";
import { faqPageJsonLd, professionalServiceJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/")({
  loader: () => getPosts(3).catch(() => []),
  head: () => ({
    ...pageHead({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
    scripts: [
      jsonLdScript(professionalServiceJsonLd()),
      jsonLdScript(websiteJsonLd()),
      jsonLdScript(faqPageJsonLd()),
    ],
  }),
  component: Index,
});

function Index() {
  const latestPosts = Route.useLoaderData();
  const [pkg, setPkg] = useState<PackageName>("Not sure yet");

  const choosePackage = (name: PackageName) => {
    setPkg(name);
    const el = document.getElementById("contact");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(
      () => document.getElementById("contact-name")?.focus({ preventScroll: true }),
      reduce ? 0 : 600,
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to contact form
      </a>
      <Header />
      <main>
        <Hero />
        <Industries />
        <Features />
        <Work />
        <Pricing onChoose={choosePackage} />
        <Areas />
        <Process />
        <BlogTeaser posts={latestPosts} />
        <Faq />
        <Contact pkg={pkg} onPkgChange={setPkg} />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
