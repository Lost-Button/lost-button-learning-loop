import { createFileRoute } from "@tanstack/react-router";
import { AssistantPage } from "@/components/lost-button/assistant";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Learning assistant | LOST BUTTON" },
      { name: "description", content: "Explore process scheduling through three explanation styles and a short sample quiz." },
      { property: "og:title", content: "Learning assistant | LOST BUTTON" },
      { property: "og:description", content: "Take a second look at process scheduling with a fresh example and quiz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssistantPage,
});