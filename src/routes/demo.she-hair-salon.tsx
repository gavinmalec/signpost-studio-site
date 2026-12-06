import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-content";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { demoPageJsonLd } from "@/lib/structured-data";
import { SheHairSalon } from "@/components/demo/SheHairSalon";

const TITLE = "Salon and Spa Website Design Example, Kilimani | Signpost Studio";
const DESCRIPTION =
  "She Hair Salon is a sample hair salon and spa website by Signpost Studio, with a KSh price list, gallery, team and online booking for a Kilimani salon in Nairobi.";
const PATH = "/demo/she-hair-salon";
const IMAGE = `${SITE_URL}/og/she-hair-salon.jpg`;

export const Route = createFileRoute("/demo/she-hair-salon")({
  head: () => {
    const seo = pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: {
        url: IMAGE,
        alt: "She Hair Salon demo website: braids, locs and natural hair in Kilimani",
      },
    });
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Hanken+Grotesk:wght@300;400;500;600;700&family=Caveat:wght@500&display=swap",
        },
      ],
      scripts: [
        jsonLdScript(
          demoPageJsonLd({
            name: "She Hair Salon",
            path: PATH,
            description: DESCRIPTION,
            image: IMAGE,
          }),
        ),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "She Hair Salon", path: PATH },
          ]),
        ),
      ],
    };
  },
  component: SheHairSalon,
});
