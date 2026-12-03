import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://subhash-portfolio-direct-box.vercel.app/",
      },
    ],
    meta: [
      { title: "Subhash | Digital Portfolio" },
      {
        name: "description",
        content:
          "Building Ideas Into Digital Experiences — projects, skills and training of a student creator.",
      },
      { property: "og:title", content: "Subhash | Digital Portfolio" },
      {
        property: "og:description",
        content: "Building Ideas Into Digital Experiences.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://subhash-portfolio-direct-box.vercel.app/",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
