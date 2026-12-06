import { createFileRoute, redirect } from "@tanstack/react-router";

// The Guides section was renamed to Blog; keep old links working.
export const Route = createFileRoute("/guides/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/blog/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
});
