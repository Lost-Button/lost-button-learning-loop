
import { createFileRoute } from "@tanstack/react-router";
import { ProfessorPage } from "@/components/lost-button/professor";

export const Route = createFileRoute("/professor")({
  head: () => ({
    meta: [
      { title: "Professor studio | LOST BUTTON" },
      { name: "description", content: "See classroom confusion trends and respond while a lecture is still in progress." },
      { property: "og:title", content: "Professor studio | LOST BUTTON" },
      { property: "og:description", content: "Classroom analytics and teaching insights for the current sample session." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfessorPage,
});
