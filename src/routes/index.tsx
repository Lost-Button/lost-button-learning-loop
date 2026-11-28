import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/lost-button/landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LOST BUTTON — Don't let confusion go unheard" },
      { name: "description", content: "Anonymous classroom feedback that turns confusion into clearer learning." },
      { property: "og:title", content: "LOST BUTTON — Don't let confusion go unheard" },
      { property: "og:description", content: "Anonymous classroom feedback that turns confusion into clearer learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});