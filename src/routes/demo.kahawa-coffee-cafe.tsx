import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-content";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { demoPageJsonLd } from "@/lib/structured-data";
import { KahawaCafe } from "@/components/demo/KahawaCafe";

const TITLE = "Coffee Shop Website Design Example, Nairobi | Signpost Studio";
const DESCRIPTION =
  "Kahawa Coffee Cafe is a sample coffee shop website by Signpost Studio, with a KSh menu, opening hours, location and Instagram gallery for a Westlands café in Nairobi.";
const PATH = "/demo/kahawa-coffee-cafe";
const IMAGE = `${SITE_URL}/og/kahawa-coffee-cafe.jpg`;

export const Route = createFileRoute("/demo/kahawa-coffee-cafe")({
  head: () => {
    const seo = pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: {
        url: IMAGE,
        alt: "Kahawa Coffee Cafe demo website: a woman taking her first sip of coffee by a window in Westlands",
      },
    });
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Saira+Stencil+One&display=swap",
        },
      ],
      scripts: [
        jsonLdScript(
          demoPageJsonLd({
            name: "Kahawa Coffee Cafe",
            path: PATH,
            description: DESCRIPTION,
            image: IMAGE,
          }),
        ),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Kahawa Coffee Cafe", path: PATH },
          ]),
        ),
      ],
    };
  },
  component: KahawaCafe,
});
