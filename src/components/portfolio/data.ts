/**
 * All portfolio content lives here. To add a project, qualification or certificate,
 * add an object to the matching list. Optional fields are shown only when filled in,
 * so never put guessed or placeholder values in them.
 */
export type Link = { label: string; url: string };

export const profile = {
  name: "Subhash Bhagdiya",
  role: "RAC Technician · Student · Digital Project Builder",
  email: "subhash14551221@gmail.com",
  socialLinks: [{ label: "GitHub", url: "https://github.com/subhashbhagdiya-alt" }],
  /** The professional summary on the resume. */
  summary:
    "ITI-trained Refrigeration & Air Conditioning technician with Assistant Technician experience. Skilled in AC servicing, basic troubleshooting, customer handling and service coordination. Good communication skills, basic computer knowledge and a responsible, team-oriented approach.",
  bio: "An ITI-trained Refrigeration & Air Conditioning technician with hands-on service experience, currently pursuing B.A. and exploring AI-assisted website and app projects.",
  languages: ["Hindi (Fluent)", "English (Basic)"],
  interests: ["AI", "Website Building", "AI Tools", "BGMI", "Chess"],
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
  "I have ITI training in Mechanic Refrigeration & Air Conditioning and experience as an Assistant Technician. Alongside my B.A. studies, I use AI tools to plan, build and improve website, app and learning projects.";

export const aboutTopics = [
  {
    title: "What I’m interested in",
    hint: "The areas I like exploring",
    points: ["Exploring AI and AI tools", "Building websites and digital projects", "BGMI and chess"],
  },
  {
    title: "What I’m building",
    hint: "Live work you can open",
    points: [
      "ExamPrep, a live exam preparation website.",
      "More website, AI and app ideas, added here once they have a live link.",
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
    title: "B.A. — 2nd Year",
    course: "Bachelor of Arts",
    type: "Degree",
    status: "Pursuing",
    details: ["Currently pursuing the B.A. degree."],
  },
  {
    id: "iti-mrac",
    title: "ITI — MRAC",
    course: "MRAC — Mechanic Refrigeration & Air Conditioning",
    type: "Vocational qualification",
    status: "Completed",
    year: "2023",
    details: [
      "Training in refrigeration and air conditioning servicing, maintenance and troubleshooting.",
    ],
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
    title: "ExamPrep",
    status: "Live website",
    tone: "live",
    categories: ["Web", "Education"],
    summary: "An exam preparation platform designed to make practice and revision more organised.",
    details: [
      "Structured practice for exam preparation.",
      "Focus on clear organisation of subjects and topics.",
      "Live website available to visit.",
    ],
    stack: ["Web platform", "Education"],
    links: [\n      { label: "Open live website", url: "https://exam-prep-direct-box.vercel.app" },\n      { label: "View source code", url: "https://github.com/subhashbhagdiya-alt/exam-mock-platform" },\n    ],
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
    text: "Assistant Technician at Weartech Engineering Pvt. Ltd., Bhopal.",
  },
  {
    stage: "Certificates",
    title: "LinkedIn Learning",
    text: "Working with Computers and Devices, and Working and Collaborating Online.",
  },
  {
    stage: "Now",
    title: "B.A. and projects",
    text: "Pursuing B.A. and building AI, web, app and education projects.",
  },
];
