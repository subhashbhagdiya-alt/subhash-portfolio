import { aboutTopics, certificates, experience, profile, projects, skillGroups } from "../data";

export type GuideStop = { id: string; title: string; line: string };

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const issuers = [...new Set(certificates.map((c) => c.issuer))];

/**
 * What the guide says at each stop, in page order. Counts and names come from
 * data.ts, so the lines stay true when the content changes.
 */
export const guideStops: GuideStop[] = [
  {
    id: "about",
    title: "About",
    line: `${profile.name} has ${experience[0]!.duration} of experience as an ${experience[0]!.role}. Open the ${aboutTopics.length} cards for interests, projects and the career goal.`,
  },
  {
    id: "qualification",
    title: "Qualification",
    line: `Education and training come first, then work at ${experience[0]!.company}. Tap a card for details.`,
  },
  {
    id: "resume",
    title: "Resume",
    line: "A print-ready summary of verified experience, education, technical skills and certificates. Use Save resume as PDF to export it.",
  },
  {
    id: "certificates",
    title: "Certificates",
    line: `There are ${certificates.length} certificates here, from ${list(issuers)}.`,
  },
  {
    id: "projects",
    title: "Projects",
    line:
      projects.length === 1
        ? `${projects[0]!.title} is the project listed here. Tap the card to see its details and links.`
        : `${projects.length} projects, such as ${list(projects.slice(0, 3).map((p) => p.title))}. Tap one to see features and progress.`,
  },
  {
    id: "person",
    title: "Person",
    line: `Meet ${profile.name}: ${profile.role}. Interests, languages and quick details are all here.`,
  },
  {
    id: "skills",
    title: "Skills",
    line: `Skills are grouped into ${list(skillGroups.map((g) => lower(g.title)))}.`,
  },
  {
    id: "contact",
    title: "Contact",
    line: "That’s the tour! Send a message with the form, or email directly.",
  },
];
