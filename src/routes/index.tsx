import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baby | Digital Portfolio" },
      {
        name: "description",
        content:
          "Building Ideas Into Digital Experiences — projects, skills and training of a student creator.",
      },
      { property: "og:title", content: "Baby | Digital Portfolio" },
      {
        property: "og:description",
        content: "Building Ideas Into Digital Experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
