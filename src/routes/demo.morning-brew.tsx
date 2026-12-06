import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address for the Kahawa Coffee Cafe demo; kept so links already shared still work.
export const Route = createFileRoute("/demo/morning-brew")({
  beforeLoad: () => {
    throw redirect({ to: "/demo/kahawa-coffee-cafe", statusCode: 301 });
  },
});
