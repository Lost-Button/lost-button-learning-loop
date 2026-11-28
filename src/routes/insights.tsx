import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/lost-button/insights";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Teaching insights | LOST BUTTON" },
      { name: "description", content: "See the topics that need a second pass and review practical, sample teaching suggestions." },
      { property: "og:title", content: "Teaching insights | LOST BUTTON" },
      { property: "og:description", content: "Turn anonymous classroom signals into a thoughtful next step." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InsightsPage,
});