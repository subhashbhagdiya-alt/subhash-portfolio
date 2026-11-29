import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AnimeCharacter } from "@/components/portfolio/character/AnimeCharacter";
import { certificates, nav, projects, qualifications } from "@/components/portfolio/data";
import { Portfolio } from "@/components/portfolio/Portfolio";

describe("Portfolio", () => {
  const html = renderToString(<Portfolio />);

  it("server-renders a section for every navigation link", () => {
    for (const { id } of nav) {
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("renders every project, qualification and certificate", () => {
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

  it("dresses the character differently in each season", () => {
    const looks = (["summer", "rain", "winter"] as const).map((season) =>
      renderToString(<AnimeCharacter season={season} />),
    );
    expect(new Set(looks).size).toBe(3);
  });

  it("keeps project ids unique", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
});
