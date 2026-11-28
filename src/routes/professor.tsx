import { createFileRoute } from "@tanstack/react-router";
import { ProfessorPage } from "@/components/lost-button/professor";

export const Route = createFileRoute("/professor")({
  head: () => ({
    meta: [
      { title: "Professor studio | LOST BUTTON" },
      { name: "description", content: "Review live classroom signals, topic-level confusion, and recent learning activity." },
      { property: "og:title", content: "Professor studio | LOST BUTTON" },
      { property: "og:description", content: "A real-time view of where students could use another explanation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfessorPage,
});