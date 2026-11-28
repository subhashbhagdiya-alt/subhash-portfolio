export type Category = "AI" | "Web" | "App" | "Education" | "Gaming";
export type Project = {
  id: string; title: string; status: string; tone: "live" | "progress" | "pending" | "planning" | "soon";
  categories: Category[]; summary: string; details: string[]; stack: string[];
};

export const projects: Project[] = [
  { id: "exampre", title: "ExamPre", status: "Ongoing", tone: "progress", categories: ["Web", "Education"],
    summary: "An exam preparation platform designed to make practice and revision more organised.",
    details: ["Structured practice for exam preparation.", "Focus on clear organisation of subjects and topics.", "Currently in active development."],
    stack: ["Web platform", "Planning", "AI-assisted building"] },
  { id: "viralpilot", title: "ViralPilot AI", status: "Rendering test pending", tone: "pending", categories: ["AI", "Web"],
    summary: "Turns long YouTube videos into short highlight clips with captions, ready for any platform.",
    details: ["Extracts highlight moments from YouTube videos.", "Adds captions to clips.", "Exports in 9:16, 1:1 and 16:9 aspect ratios.", "Renders and downloads clips using FFmpeg.", "Next step: completing the rendering test."],
    stack: ["AI", "FFmpeg", "Video processing"] },
  { id: "handwrite", title: "Handwrite AI", status: "Concept · In progress", tone: "progress", categories: ["AI"],
    summary: "A handwriting recognition concept that turns handwritten text into digital text.",
    details: ["Exploring handwriting recognition with AI.", "Currently at concept and early build stage."],
    stack: ["AI", "Recognition"] },
  { id: "tricktable", title: "Trick Table Maths", status: "Website live · APK pending", tone: "live", categories: ["Web", "App", "Education"],
    summary: "A learning website for maths tricks and multiplication tables.",
    details: ["Maths shortcuts and tricks for faster calculation.", "Multiplication tables for learners.", "Website is live.", "Android app (APK) is pending."],
    stack: ["Website", "Android APK", "Education"] },
  { id: "privacyflip", title: "Privacy Flip", status: "Concept · APK pending", tone: "pending", categories: ["App"],
    summary: "A privacy utility app concept for keeping personal content protected.",
    details: ["Privacy-focused utility idea.", "Android app (APK) is pending."],
    stack: ["Android", "Utility", "Privacy"] },
  { id: "bgmi", title: "BGMI Tournament App", status: "Planning", tone: "planning", categories: ["App", "Gaming"],
    summary: "A tournament app for BGMI players with match modes, maps, prizes and rewards.",
    details: ["Modes: Solo, Duo, Squad and TDM.", "Maps: Livik, Erangel and Miramar.", "Tournament prizes and a leaderboard.", "Reward points for players.", "Currently in the planning stage."],
    stack: ["App design", "Gaming", "Leaderboards"] },
  { id: "mathnotes", title: "Math Formula & Short Tricks Notes", status: "Pending", tone: "pending", categories: ["Education"],
    summary: "A 50–100 page collection of maths formulas and short tricks.",
    details: ["Planned length: 50–100 pages.", "Formulas and short tricks in one place.", "Writing is pending."],
    stack: ["Notes", "Education"] },
  { id: "aiweb", title: "AI Website Project", status: "Details coming soon", tone: "soon", categories: ["AI", "Web"],
    summary: "An AI-powered website project. Name and details are not confirmed yet.",
    details: ["Details coming soon."],
    stack: ["AI", "Web"] },
];

export const skills = [
  { name: "AI-assisted building", desc: "Using AI tools to plan, build and improve projects." },
  { name: "Website & app planning", desc: "Shaping ideas into features, screens and steps." },
  { name: "Digital tools", desc: "Comfortable across everyday digital and creative tools." },
  { name: "Computer & device skills", desc: "Working confidently with computers and devices." },
  { name: "Collaboration", desc: "Working and collaborating online with others." },
  { name: "Project design", desc: "Designing project structure, flow and presentation." },
];