import { createFileRoute } from "@tanstack/react-router";
import { StudentPage } from "@/components/lost-button/student";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student space | LOST BUTTON" },
      { name: "description", content: "Join your lecture, share an anonymous confusion signal, and revisit a topic at your own pace." },
      { property: "og:title", content: "Student space | LOST BUTTON" },
      { property: "og:description", content: "A quieter way to ask for another explanation during class." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudentPage,
});