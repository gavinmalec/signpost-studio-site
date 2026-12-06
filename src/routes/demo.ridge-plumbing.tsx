import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-content";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { demoPageJsonLd } from "@/lib/structured-data";
import { RidgePlumbing } from "@/components/demo/RidgePlumbing";

const TITLE = "Plumbing Website Design Example, Nairobi | Signpost Studio";
const DESCRIPTION =
  "Ridge Plumbing is a sample plumbing and home services website by Signpost Studio, with services, Nairobi coverage areas, a call-now button and a quote request form.";
const PATH = "/demo/ridge-plumbing";
const IMAGE = `${SITE_URL}/og/ridge-plumbing.jpg`;

export const Route = createFileRoute("/demo/ridge-plumbing")({
  head: () => {
    const seo = pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: { url: IMAGE, alt: "Ridge Plumbing demo website: Burst pipe at 2 a.m.? We pick up." },
    });
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@500;600&display=swap",
        },
      ],
      scripts: [
        jsonLdScript(
          demoPageJsonLd({
            name: "Ridge Plumbing",
            path: PATH,
            description: DESCRIPTION,
            image: IMAGE,
          }),
        ),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Ridge Plumbing", path: PATH },
          ]),
        ),
      ],
    };
  },
  component: RidgePlumbing,
});
