import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address for the She Hair Salon demo; kept so links already shared still work.
export const Route = createFileRoute("/demo/fern-and-fringe")({
  beforeLoad: () => {
    throw redirect({ to: "/demo/she-hair-salon", statusCode: 301 });
  },
});
