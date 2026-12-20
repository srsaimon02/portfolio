export type Milestone = {
  title: string;
  period: string;
  text: string;
  now?: boolean;
  future?: boolean;
};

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

export const story: Milestone[] = [
  {
    title: "Where it started",
    period: "2019",
    text: "I hosted gaming tournaments every week for around 850 players on discord. I wrote my first piece of code " +
            "for a Discord bot to make managing these events efficient. ",
  },
  {
    title: "Building the foundations",
    period: "2020 – 2023",
    text: "Maths, physics and business at sixth form, then a STEM foundation year at " + 
            "the University of Leicester, finished with 75%.",
  },
  {
    title: "University",
    period: "2023 – 2025",
    text: "At the University of Nottingham I learned to think like an engineer. Every project taught me something new, every deadline " + 
            "sharpened how I plan. Lastly, a year long software engineering project for JCB that received an award for project of the year.",
  },
  {
    title: "A year out",
    period: "2025 – 2026",
    text: "A gap year working full time at Lidl, solo travelling around Europe and exploring UK.",
  },
  {
    title: "Final year of university",
    period: "2026",
    text: "Writing a dissertation addressing a real world problem: when quantum computers could break " +
            "today's encryption. I am applying what I learned at uni so far and on my gap year into "+ 
            "practice and putting myself forward, stepping up to leadership positions.",
    now: true,
  },
];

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
