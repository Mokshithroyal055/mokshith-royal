// All personal content for the portfolio lives here: edit this file to update
// the site. Entries marked `placeholder: true` are stand-ins waiting for the
// owner's real details and show a "Placeholder" tag on the page.

export const profile = {
  name: "Ch.Mokshith Royal",
  initials: "MR",
  // Short title used in the browser tab.
  title: "B.Tech Student, Computer Science & AI",
  headline: "B.Tech Student | Computer Science & AI | Exploring Technology, AI & Innovation",
  degreeShort: "B.Tech CSE (Artificial Intelligence)",
  year: "3rd Year",
  about:
    "I am a B.Tech CSE (Artificial Intelligence) student passionate about software development, artificial intelligence and emerging technologies. I have basic Python programming and project experience. I am continuously learning and exploring new technologies.",
  // Leave a value empty ("") until you have the real one: the page then shows
  // an inactive "To be added" button instead of a broken link.
  email: "",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-profile"
  github: "", // e.g. "https://github.com/your-username"
  resumeUrl: "", // link to your resume file; the Download Resume button stays inactive while empty
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

// Steps shown under "My learning journey" in About, oldest first.
export const learningJourney: { period: string; title: string; text: string }[] = [
  {
    period: "2022 – 2025",
    title: "Diploma in Computer Engineering (CME)",
    text: "Studied at CBIT and built the Student Database Management System, which won 1st Prize.",
  },
  {
    period: "2025 – 2028",
    title: "B.Tech CSE (Artificial Intelligence)",
    text: "Studying at CBIT and working on MediScan AI and Visual Scene Storyteller.",
  },
  {
    period: "Now",
    title: "Continuously learning",
    text: "Exploring Artificial Intelligence, Machine Learning and Full Stack Development.",
  },
];

export const careerInterests = [
  "Artificial Intelligence and Machine Learning",
  "Full Stack Web Development",
];

// Topics you are studying right now. Placeholder entries show with a dashed
// outline: replace them with e.g. { name: "Deep Learning" }.
export const currentlyLearning: { name: string; placeholder?: boolean }[] = [
  { name: "Add a topic", placeholder: true },
  { name: "Add a topic", placeholder: true },
  { name: "Add a topic", placeholder: true },
];

export const internship = {
  title: "Open to Internship Opportunities",
  text: "I am open to internship opportunities in Artificial Intelligence, Machine Learning and Full Stack Web Development.",
};

export const skillsNote = "Technologies I am familiar with or currently learning.";

export const skillGroups: { title: string; note: string; skills: string[] }[] = [
  { title: "Programming", note: "Languages I am familiar with.", skills: ["Python", "C", "Java"] },
  { title: "AI / ML", note: "An area I am learning and exploring.", skills: ["Machine Learning"] },
  { title: "AI Technologies", note: "Topics I am exploring through my projects.", skills: ["NLP", "Computer Vision"] },
  { title: "Web Development", note: "Technologies I am familiar with or learning.", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Database", note: "Familiar with the basics.", skills: ["SQL"] },
  { title: "Tools", note: "Tools I use while coding.", skills: ["VS Code", "Git"] },
];

export const projectsIntro = "Projects from my Diploma and B.Tech.";

export type Project = {
  title: string;
  context: string;
  description: string;
  features?: string[];
  tags: string[];
  award?: string;
  github: string; // leave "" until the repository link is ready
  placeholder?: boolean; // true while the description is still to be written
};

export const projects: Project[] = [
  {
    title: "Student Database Management System",
    context: "Diploma project",
    description: "A system for managing student records.",
    features: ["Add", "Update", "Search", "Delete", "View"],
    tags: [],
    award: "1st Prize",
    github: "",
  },
  {
    title: "MediScan AI",
    context: "B.Tech project",
    description: "Add a short description of this project here.",
    tags: [],
    github: "",
    placeholder: true,
  },
  {
    title: "Visual Scene Storyteller",
    context: "B.Tech project",
    description: "A project combining Computer Vision and Natural Language Processing.",
    tags: ["Computer Vision", "NLP"],
    github: "",
    placeholder: true,
  },
];

export const achievements = [
  {
    title: "1st Prize",
    detail: "Student Database Management System, during Diploma",
  },
];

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

export const education: {
  degree: string;
  status?: string;
  institution: string;
  period: string;
  details: string[];
  placeholder?: boolean; // true while the institution is still to be added
}[] = [
  {
    degree: "B.Tech – Computer Science and Engineering (Artificial Intelligence)",
    status: "Currently in 3rd Year",
    institution: "Chaitanya Bharathi Institute of Technology (CBIT)",
    period: "2025 – 2028",
    details: ["CGPA: 8.96"],
  },
  {
    degree: "Diploma – Computer Engineering (CME)",
    institution: "Chaitanya Bharathi Institute of Technology (CBIT)",
    period: "2022 – 2025",
    details: [],
  },
];

// Placeholder cards: replace with your participation certificates.
export const certifications = [1, 2, 3].map((n) => ({
  title: `Participation Certificate ${n}`,
  issuer: "Event or organization name",
  date: "Certificate to be uploaded",
  placeholder: true,
}));

// Text for the banner shown above Contact, taken from the About text.
export const banner = {
  badgeLabel: profile.year,
  badgeText: profile.degreeShort,
  title: "Continuously learning,",
  titleLine2: "exploring new technologies",
  description:
    "Passionate about software development, artificial intelligence and emerging technologies.",
};
