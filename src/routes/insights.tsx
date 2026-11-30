
import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/lost-button/insights";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Teaching insights | LOST BUTTON" },
      { name: "description", content: "Review sample classroom feedback and practical teaching suggestions for the lecture." },
      { property: "og:title", content: "Teaching insights | LOST BUTTON" },
      { property: "og:description", content: "A focused report of classroom topics to revisit and sample next steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InsightsPage,
});
