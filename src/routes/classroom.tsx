import { createFileRoute } from "@tanstack/react-router";
import { ClassroomPage } from "@/components/lost-button/classroom";

export const Route = createFileRoute("/classroom")({
  head: () => ({
    meta: [
      { title: "Live classroom | LOST BUTTON" },
      { name: "description", content: "Follow the Operating Systems lecture, choose a topic, and ask for help anonymously." },
      { property: "og:title", content: "Live classroom | LOST BUTTON" },
      { property: "og:description", content: "A live classroom space for quiet questions and clearer explanations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClassroomPage,
});