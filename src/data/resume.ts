export type Entry = {
  title: string;
  place: string;
  dates: string;
  detail?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const contact = {
  email: "srs.saimon02@gmail.com",
  github: "https://github.com/srsaimon02",
  linkedin: "https://www.linkedin.com/in/srsaimon",
  cv: "/saimon-rahman-cv.pdf",
};

export const education: Entry[] = [
  {
    title: "BSc Computer Science",
    place: "University of Nottingham",
    dates: "2023 – 2027",
    detail: "Expected 2:1. Group leader in two modules.",
  },
  {
    title: "Computer Science Foundation Year",
    place: "University of Leicester",
    dates: "2022 – 2023",
    detail: "Grade achieved: 75%.",
  },
  {
    title: "A-levels",
    place: "Charnwood College",
    dates: "2020 – 2022",
    detail: "Mathematics, Physics, Business Studies.",
  },
];

export const experience: Entry[] = [
  {
    title: "Software Engineering Group Project",
    place: "University of Nottingham, sponsored by JCB",
    dates: "2024 – 2025",
    detail: "Best group project of the year. Scrum sprints, JUnit tests, Figma prototypes.",
  },
  {
    title: "Customer Advisor and Freshness Specialist",
    place: "Lidl GB",
    dates: "2025 – Present",
    detail: "Four stores in three regions, alongside full-time study.",
  },
  {
    title: "Course Representative",
    place: "University of Leicester",
    dates: "2022 – 2023",
  },
  {
    title: "Teaching Assistant",
    place: "Kumon",
    dates: "2021 – 2022",
  },
];

export const projects: Entry[] = [
  {
    title: "Quantum threat timeline",
    place: "Python, Azure Quantum Resource Estimator",
    dates: "2026 – 2027",
    detail: "Dissertation tool estimating when RSA-2048 and ECC-256 could be broken.",
  },
  {
    title: "Fastrac AR fault finder",
    place: "Android, Figma, JUnit",
    dates: "2024 – 2025",
    detail: "Augmented reality app for JCB engineers, shaped by their feedback.",
  },
  {
    title: "Smart traffic lights",
    place: "Machine learning, camera and sensor input",
    dates: "2024",
    detail: "Group build that reacts to waiting vehicles.",
  },
  {
    title: "Portfolio site",
    place: "Next.js, Tailwind, Vercel",
    dates: "2026",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Java", "Python", "C", "C++", "SQL", "JavaScript", "HTML", "CSS", "Arm Assembly"],
  },
  {
    label: "Tools",
    items: ["Git", "Next.js", "Tailwind", "JUnit", "Figma", "Azure Quantum", "IntelliJ", "Android Studio"],
  },
  {
    label: "Ways of working",
    items: ["Scrum", "Requirements and specification", "User testing", "Documentation"],
  },
];
