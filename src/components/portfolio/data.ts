/**
 * All portfolio content lives here. To add a project, qualification or certificate,
 * add an object to the matching list. Optional fields are shown only when filled in,
 * so never put guessed or placeholder values in them.
 */
export type Link = { label: string; url: string };

export const profile = {
  name: "Subhash",
  role: "RAC Technician · Student · Digital Project Builder",
  email: "subhash14551221@gmail.com",
  bio: "An ITI-trained Refrigeration & Air Conditioning technician with hands-on service experience, currently pursuing B.A. and exploring AI-assisted website and app projects.",
  languages: ["Hindi (Fluent)", "English (Basic)"],
  interests: ["AI-powered tools", "Websites", "Apps", "Education", "Creative technology"],
};

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Qualification", id: "qualification" },
  { label: "Certificates", id: "certificates" },
  { label: "Projects", id: "projects" },
  { label: "Person", id: "person" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;

export const aboutIntro =
  "I have ITI training in Mechanic Refrigeration & Air Conditioning and around one year of Assistant Technician experience. Alongside my B.A., I use AI tools to help plan, build and improve websites, apps and learning projects.";

export const aboutTopics = [
  {
    title: "What I’m interested in",
    hint: "The areas I like exploring",
    points: ["AI-powered tools", "Websites and apps", "Education and creative technology"],
  },
  {
    title: "What I’m building",
    hint: "Projects at different stages",
    points: [
      "Learning platforms such as ExamPre and Trick Table Maths.",
      "AI ideas such as ViralPilot AI and Handwrite AI.",
      "App concepts such as Privacy Flip and a BGMI tournament app.",
    ],
  },
  {
    title: "My career goal",
    hint: "Where I want to work next",
    points: [
      "Grow as an RAC / AC service technician, and explore digital support roles.",
      "Apply customer handling, troubleshooting, communication and coordination skills.",
      "Keep learning as a quick, responsible team player.",
    ],
  },
];

export type Qualification = {
  id: string;
  title: string;
  course: string;
  type: string;
  institute?: string;
  status?: string;
  year?: string;
  details?: string[];
};

export const qualifications: Qualification[] = [
  {
    id: "ba",
    title: "B.A. — 3rd Year",
    course: "Bachelor of Arts",
    type: "Degree",
    status: "Pursuing",
    details: ["Currently studying in the 3rd year."],
  },
  {
    id: "iti-mrac",
    title: "ITI — MRAC",
    institute: "ITI",
    course: "MRAC — Mechanic Refrigeration & Air Conditioning",
    type: "Vocational qualification",
    status: "Completed",
    year: "2023",
    details: ["Training in refrigeration and air conditioning servicing, maintenance and troubleshooting."],
  },
  {
    id: "tata-strive-tsec",
    title: "Tata Strive — TSEC",
    institute: "Tata Strive",
    course: "TSEC",
    type: "Skill Development Training",
    year: "2025",
  },
  {
    id: "class-12",
    title: "12th — Higher Secondary",
    course: "Higher Secondary",
    type: "School education",
    status: "Completed",
    year: "2021",
  },
  {
    id: "class-10",
    title: "10th — High School",
    course: "High School",
    type: "School education",
    status: "Completed",
  },
];

export const experience = [
  {
    id: "weartech",
    role: "Assistant Technician",
    company: "Weartech Engineering Pvt. Ltd., Bhopal",
    duration: "1 year",
    duties: [
      "AC installation and servicing (split, cassette and tower AC)",
      "Refrigerator servicing and basic troubleshooting",
      "Compressor replacement and gas charging",
      "Troubleshooting and maintenance",
      "Customer handling",
      "Service coordination",
      "Documentation",
      "Team support",
      "Preventive maintenance and basic fault diagnosis",
    ],
  },
];

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  completedOn?: string;
  certificateId?: string;
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: "computers",
    title: "Working with Computers and Devices",
    issuer: "LinkedIn Learning",
  },
  {
    id: "online",
    title: "Working and Collaborating Online",
    issuer: "LinkedIn Learning",
  },
];

export type Category = "AI" | "Web" | "App" | "Education" | "Gaming";
export type Project = {
  id: string;
  title: string;
  status: string;
  tone: "live" | "progress" | "pending" | "planning" | "soon";
  categories: Category[];
  summary: string;
  details: string[];
  stack: string[];
  links?: Link[];
};

export const projects: Project[] = [
  {
    id: "exampre",
    title: "ExamPre",
    status: "Ongoing",
    tone: "progress",
    categories: ["Web", "Education"],
    summary: "An exam preparation platform designed to make practice and revision more organised.",
    details: [
      "Structured practice for exam preparation.",
      "Focus on clear organisation of subjects and topics.",
      "Currently in active development.",
    ],
    stack: ["Web platform", "Planning", "AI-assisted building"],
    links: [{ label: "Open live website", url: "https://exam-prep-direct-box.vercel.app" }],
  },
  {
    id: "viralpilot",
    title: "ViralPilot AI",
    status: "Rendering test pending",
    tone: "pending",
    categories: ["AI", "Web"],
    summary:
      "Turns long YouTube videos into short highlight clips with captions, ready for any platform.",
    details: [
      "Extracts highlight moments from YouTube videos.",
      "Adds captions to clips.",
      "Exports in 9:16, 1:1 and 16:9 aspect ratios.",
      "Renders and downloads clips using FFmpeg.",
      "Next step: completing the rendering test.",
    ],
    stack: ["AI", "FFmpeg", "Video processing"],
  },
  {
    id: "handwrite",
    title: "Handwrite AI",
    status: "Concept · In progress",
    tone: "progress",
    categories: ["AI"],
    summary: "A handwriting recognition concept that turns handwritten text into digital text.",
    details: [
      "Exploring handwriting recognition with AI.",
      "Currently at concept and early build stage.",
    ],
    stack: ["AI", "Recognition"],
  },
  {
    id: "tricktable",
    title: "Trick Table Maths",
    status: "Website live · APK pending",
    tone: "live",
    categories: ["Web", "App", "Education"],
    summary: "A learning website for maths tricks and multiplication tables.",
    details: [
      "Maths shortcuts and tricks for faster calculation.",
      "Multiplication tables for learners.",
      "Website is live.",
      "Android app (APK) is pending.",
    ],
    stack: ["Website", "Android APK", "Education"],
  },
  {
    id: "privacyflip",
    title: "Privacy Flip",
    status: "Concept · APK pending",
    tone: "pending",
    categories: ["App"],
    summary: "A privacy utility app concept for keeping personal content protected.",
    details: ["Privacy-focused utility idea.", "Android app (APK) is pending."],
    stack: ["Android", "Utility", "Privacy"],
  },
  {
    id: "bgmi",
    title: "BGMI Tournament App",
    status: "Planning",
    tone: "planning",
    categories: ["App", "Gaming"],
    summary: "A tournament app for BGMI players with match modes, maps, prizes and rewards.",
    details: [
      "Modes: Solo, Duo, Squad and TDM.",
      "Maps: Livik, Erangel and Miramar.",
      "Tournament prizes and a leaderboard.",
      "Reward points for players.",
      "Currently in the planning stage.",
    ],
    stack: ["App design", "Gaming", "Leaderboards"],
  },
  {
    id: "mathnotes",
    title: "Math Formula & Short Tricks Notes",
    status: "Pending",
    tone: "pending",
    categories: ["Education"],
    summary: "A 50–100 page collection of maths formulas and short tricks.",
    details: [
      "Planned length: 50–100 pages.",
      "Formulas and short tricks in one place.",
      "Writing is pending.",
    ],
    stack: ["Notes", "Education"],
  },
  {
    id: "aiweb",
    title: "AI Website Project",
    status: "Details coming soon",
    tone: "soon",
    categories: ["AI", "Web"],
    summary: "An AI-powered website project. Name and details are not confirmed yet.",
    details: ["Details coming soon."],
    stack: ["AI", "Web"],
  },
];

export type SkillGroup = { title: string; skills: { name: string; desc?: string }[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Refrigeration & Air Conditioning",
    skills: [
      { name: "Split, cassette & tower AC servicing" },
      { name: "AC installation and maintenance" },
      { name: "Compressor replacement" },
      { name: "Refrigerator servicing" },
      { name: "Gas charging" },
      { name: "Troubleshooting & basic fault diagnosis" },
    ],
  },
  {
    title: "Work and office",
    skills: [
      { name: "Customer handling" },
      { name: "Office coordination" },
      { name: "Communication skills" },
      { name: "Teamwork" },
      { name: "Quick learner" },
    ],
  },
  {
    title: "Building ideas",
    skills: [
      { name: "AI-assisted building", desc: "Using AI tools to plan, build and improve projects." },
      { name: "Website & app planning", desc: "Shaping ideas into features, screens and steps." },
      { name: "Project design", desc: "Designing project structure, flow and presentation." },
    ],
  },
  {
    title: "Digital foundations",
    skills: [
      { name: "Basic computer knowledge", desc: "Working confidently with computers and devices." },
      { name: "Internet & email handling" },
      { name: "Digital tools", desc: "Comfortable across everyday digital and creative tools." },
      { name: "Online collaboration", desc: "Working and collaborating online with others." },
    ],
  },
];

export const journey = [
  { stage: "School", title: "10th and 12th", text: "High School and Higher Secondary completed." },
  {
    stage: "Vocational",
    title: "ITI — MRAC",
    text: "Mechanic Refrigeration & Air Conditioning.",
  },
  { stage: "Training", title: "Tata Strive — TSEC", text: "Skill Development Training." },
  {
    stage: "Work",
    title: "Assistant Technician",
    text: "One year at Weartech Engineering Pvt. Ltd., Bhopal.",
  },
  {
    stage: "Certificates",
    title: "LinkedIn Learning",
    text: "Working with Computers and Devices, and Working and Collaborating Online.",
  },
  {
    stage: "Now",
    title: "B.A. and projects",
    text: "Pursuing B.A. (3rd year) and building AI, web, app and education projects.",
  },
];
