import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { createDeck, ROUTINES } from "@/components/portfolio/character/acts";
import { AnimeCharacter } from "@/components/portfolio/character/AnimeCharacter";
import { HERO_ROSTER } from "@/components/portfolio/character/PowerHero";
import { POSES, type Pose } from "@/components/portfolio/character/poses";
import {
  certificates,
  experience,
  nav,
  projects,
  qualifications,
  skillGroups,
} from "@/components/portfolio/data";
import { guideStops } from "@/components/portfolio/guide/script";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { FOUR_SEASONS, RITUS } from "@/lib/season";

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
    expect(html).toContain("Weartech Engineering, Bhopal");
  });

  it("provides a print-ready resume with verified sections", () => {
    expect(html).toContain('id="resume"');
    expect(html).toContain("Save resume as PDF");
    for (const heading of [
      "Professional Summary",
      "Work Experience",
      "Education &amp; Training",
      "Technical Skills",
      "Certificates",
    ]) {
      expect(html).toContain(heading);
    }
  });

  it("limits the RAC profile to verified skills and duties", () => {
    const text = JSON.stringify({ experience, skillGroups });
    for (const claim of [
      "AC installation",
      "Documentation",
      "Preventive maintenance",
      "Service coordination",
    ]) {
      expect(text).not.toContain(claim);
    }
    for (const skill of ["Compressor replacement", "Gas charging", "Refrigerator servicing"]) {
      expect(text).toContain(skill);
    }
  });

  it("offers a working email link", () => {
    expect(html).toContain('href="mailto:subhash14551221@gmail.com"');
  });

  it("keeps the contact form fields", () => {
    for (const field of ["name", "email", "message"]) {
      expect(html).toContain(`name="${field}"`);
    }
  });

  it("dresses the character differently in each ritu", () => {
    const looks = RITUS.map((ritu) => renderToString(<AnimeCharacter ritu={ritu.id} />));
    expect(new Set(looks).size).toBe(6);
  });

  it("includes a roster of original heroes with individual powers", () => {
    expect(HERO_ROSTER.length).toBeGreaterThanOrEqual(10);
    expect(new Set(HERO_ROSTER.map((hero) => hero.id)).size).toBe(HERO_ROSTER.length);
    expect(HERO_ROSTER.every((hero) => hero.name && hero.power && hero.action)).toBe(true);
  });

  it("renders a hero SVG with its power identity", () => {
    const character = renderToString(<AnimeCharacter ritu="hemant" pose="idle" />);
    expect(character).toContain('data-character="volt"');
    expect(character).toContain('data-hero="Volt"');
    expect(character).toContain('data-power="lightning"');
  });

  it("draws every pose differently", () => {
    const poses = Object.keys(POSES) as Pose[];
    const drawn = poses.map((pose) => renderToString(<AnimeCharacter ritu="sharad" pose={pose} />));
    expect(new Set(drawn).size).toBe(poses.length);
  });

  it("performs every act before repeating, starting with magic", () => {
    const deal = createDeck(() => 0.42);
    const dealt = Array.from({ length: ROUTINES.length * 3 }, () => deal().id);
    expect(dealt[0]).toBe("magic");
    expect(new Set(dealt.slice(0, ROUTINES.length)).size).toBe(ROUTINES.length);
    expect(dealt.some((id, i) => i > 0 && id === dealt[i - 1])).toBe(false);
  });

  it("shows the professional summary from the resume", () => {
    expect(html).toContain("From my resume");
    expect(html).toContain("experience as an Assistant Technician");
    expect(html).not.toContain("one year of experience");
  });

  it("shows the name from the resume", () => {
    expect(html).toContain("Subhash");
    expect(html).not.toContain("Subhash Bhagdiya");
    expect(html).not.toContain("Baby");
  });

  it("has a panel for the date, seasons, ritus and festivals", () => {
    expect(html).toContain('id="today"');
    for (const { hindi } of RITUS) expect(html).toContain(hindi);
    for (const { english } of FOUR_SEASONS) expect(html).toContain(english);
  });

  it("guides visitors through every section after the hero, in page order", () => {
    expect(guideStops.map((stop) => stop.id)).toEqual(nav.slice(1).map((item) => item.id));
  });

  it("offers the guided tour from the first screen", () => {
    expect(html).toContain("Take the tour");
  });

  it("shows the correct ExamPrep project title and verified source link", () => {
    const project = projects.find((item) => item.id === "exampre");
    expect(project?.title).toBe("ExamPrep");
    expect(project?.links).toContainEqual({
      label: "View source code",
      url: "https://github.com/subhashbhagdiya-alt/exam-mock-platform",
    });
    expect(html).not.toContain("ExamPre, a live exam preparation website.");
  });

  it("keeps project ids unique", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
});
