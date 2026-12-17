// All personal content for the portfolio lives here: edit this file to update
// the site. Entries marked `placeholder: true` are stand-ins waiting for the
// owner's real details and show a "Placeholder" tag on the page.

export const profile = {
  name: "Ch. Venkata Mokshith",
  initials: "VM",
  title: "Aspiring Software & AI Engineer",
  degreeShort: "B.Tech CSE (Artificial Intelligence)",
  year: "3rd Year",
  about:
    "I am a B.Tech CSE (Artificial Intelligence) student passionate about software development, artificial intelligence and emerging technologies. I have basic Python programming and project experience. I am continuously learning and exploring new technologies.",
  // Placeholders: replace with your real contact details.
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

// Areas of interest, taken from the About text.
export const interests = [
  "Software Development",
  "Artificial Intelligence",
  "Emerging Technologies",
];

export type Skill = { name: string; level?: string; placeholder?: boolean };

// Only confirmed skills are listed. To add one, replace a placeholder entry
// with e.g. { name: "Java", level: "Basic" }.
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: "Basic" },
      { name: "Add a language", placeholder: true },
      { name: "Add a language", placeholder: true },
    ],
  },
  {
    title: "Other Technologies",
    skills: [
      { name: "Add a technology", placeholder: true },
      { name: "Add a technology", placeholder: true },
      { name: "Add a technology", placeholder: true },
    ],
  },
];

export const projectsIntro =
  "I have basic Python project experience. Project details will be added here.";

// Placeholder cards: replace each with a real project.
export const projects = [1, 2, 3].map((n) => ({
  title: `Project Title ${n}`,
  description:
    "Add a short description of this project here: the problem it solves, how it works and what you built.",
  tags: ["Tech used", "Tech used"],
  github: "https://github.com/your-username/project-repo",
  placeholder: true,
}));

// Placeholder entries: replace with real internships or work experience.
export const experience = [
  {
    role: "Role / Position",
    organization: "Company or organization name",
    period: "Start – End",
    details: ["Add what you worked on here."],
    placeholder: true,
  },
];

export const education = {
  degree: "B.Tech – Computer Science and Engineering (Artificial Intelligence)",
  status: "Currently in 3rd Year",
  // Placeholders below.
  institution: "Your College / University Name",
  period: "Start year – End year",
  details: ["CGPA: add your score", "Relevant coursework: add your subjects"],
};

// Placeholder cards: replace with real certifications.
export const certifications = [1, 2, 3].map((n) => ({
  title: `Certification Title ${n}`,
  issuer: "Issuing organization",
  date: "Month Year",
  placeholder: true,
}));

// Text for the three banners on the page, taken from the About text.
export const banners = {
  afterHero: {
    badgeLabel: profile.year,
    badgeText: profile.degreeShort,
    title: "Passionate about",
    titleLine2: "software & AI",
    description:
      "Passionate about software development, artificial intelligence and emerging technologies.",
  },
  beforeProjects: {
    badgeLabel: "Python",
    badgeText: "Basic programming",
    title: "Building with",
    titleLine2: "Python",
    description: "I have basic Python programming and project experience.",
  },
  beforeContact: {
    badgeLabel: profile.year,
    badgeText: profile.degreeShort,
    title: "Continuously learning,",
    titleLine2: "exploring new technologies",
    description: "I am continuously learning and exploring new technologies.",
  },
};
