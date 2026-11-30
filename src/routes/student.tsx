
import { createFileRoute } from "@tanstack/react-router";
import { StudentPage } from "@/components/lost-button/student";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student space | LOST BUTTON" },
      { name: "description", content: "Follow a lecture, share anonymous confusion signals, and revisit difficult topics." },
      { property: "og:title", content: "Student space | LOST BUTTON" },
      { property: "og:description", content: "A private student space for clearer classroom learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudentPage,
});
