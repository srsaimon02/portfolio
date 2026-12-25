export type Entry = {
  title: string;
  place: string;
  dates: string;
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
  },
  {
    title: "Computer Science Foundation Year",
    place: "University of Leicester",
    dates: "2022 – 2023",
  },
  {
    title: "A-levels",
    place: "Charnwood College",
    dates: "2020 – 2022",
  },
];

export const experience: Entry[] = [
  {
    title: "Game Developer",
    place: "Gamelake",
    dates: "2026 – Present",
  },
  {
    title: "Software Engineering Group Project",
    place: "University of Nottingham, sponsored by JCB",
    dates: "2024 – 2025",
  },
  {
    title: "Customer Advisor and Freshness Specialist",
    place: "Lidl GB",
    dates: "2025 – Present",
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
