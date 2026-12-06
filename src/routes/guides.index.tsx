import { createFileRoute, redirect } from "@tanstack/react-router";

// The Guides section was renamed to Blog; keep old links working.
export const Route = createFileRoute("/guides/")({
  beforeLoad: () => {
    throw redirect({ to: "/blog", statusCode: 301 });
  },
});
