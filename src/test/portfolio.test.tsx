import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AnimeCharacter } from "@/components/portfolio/character/AnimeCharacter";
import { certificates, nav, projects, qualifications } from "@/components/portfolio/data";
import { guideStops } from "@/components/portfolio/guide/script";
import { Portfolio } from "@/components/portfolio/Portfolio";

describe("Portfolio", () => {
  const html = renderToString(<Portfolio />);

  it("server-renders a section for every navigation link", () => {
    for (const { id } of nav) {
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("renders portfolio content and shows the public display name", () => {
    for (const { title } of [...projects, ...qualifications, ...certificates]) {
      expect(html).toContain(title.replace(/&/g, "&amp;"));
    }
  });

  it("shows work experience", () => {
    expect(html).toContain("Weartech Engineering Pvt. Ltd., Bhopal");
  });

  it("offers a working email link", () => {
    expect(html).toContain('href="mailto:subhash14551221@gmail.com"');
  });

  it("keeps the contact form fields", () => {
    for (const field of ["name", "email", "message"]) {
      expect(html).toContain(`name="${field}"`);
    }
  });

  it("renders all four season and six ritu choices with five visual styles", () => {
    const looks = (["spring", "summer", "autumn", "winter", "rain", "vasant", "grishma", "varsha", "sharad", "hemant", "shishir"] as const).map((season) => renderToString(<AnimeCharacter season={season} />));
    expect(new Set(looks).size).toBe(5);
    expect(html).toContain("Subhash");
    expect(html).not.toContain("Baby");
    expect(html).toContain("4 Seasons");
    expect(html).toContain("6 Indian Ritu");
  });

  it("guides visitors through every section after the hero, in page order", () => {
    expect(guideStops.map((stop) => stop.id)).toEqual(nav.slice(1).map((item) => item.id));
  });

  it("offers the guided tour from the first screen", () => {
    expect(html).toContain("Take the tour");
  });

  it("keeps project ids unique", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
});
