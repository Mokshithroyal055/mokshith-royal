// All personal content for the portfolio lives here. Entries marked
// `placeholder: true` are stand-ins waiting for the owner's real details.

export const profile = {
  name: "Ch.Venkata Mokshith",
  initials: "VM",
  role: "B.Tech Computer Science Student",
  focus: "Artificial Intelligence",
  intro:
    "I'm a Computer Science undergraduate specializing in Artificial Intelligence, learning to build intelligent systems with machine learning, natural language processing and computer vision.",
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const interests = [
  {
    title: "Machine Learning",
    text: "Understanding how models learn from data and how to train and evaluate them well.",
  },
  {
    title: "Natural Language Processing",
    text: "Teaching machines to read, understand and generate human language.",
  },
  {
    title: "Computer Vision",
    text: "Helping computers make sense of images and video.",
  },
];

export const skillGroups = [
  { title: "Programming Languages", skills: ["Python", "C", "Java"] },
  {
    title: "Artificial Intelligence",
    skills: ["Machine Learning", "NLP", "Computer Vision", "AI"],
  },
];

export const projects = [1, 2, 3].map((n) => ({
  title: `Project Title ${n}`,
  description:
    "Add a short description of this project here: the problem it solves, how it works and what you built.",
  tags: ["Tech used", "Tech used"],
  github: "https://github.com/your-username/project-repo",
}));

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  specialization: "Specialization in Artificial Intelligence",
  institution: "Your College / University Name",
  period: "Start year – End year",
  details: ["CGPA: add your score", "Relevant coursework: add your subjects"],
};

export const certifications = [1, 2, 3].map((n) => ({
  title: `Certification Title ${n}`,
  issuer: "Issuing organization",
  date: "Month Year",
}));
