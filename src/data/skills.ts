export type Depth = "near" | "mid" | "far";

export type Skill = {
  name: string;
  depth: Depth;
  x: number;
  y: number;
  icon: string;
};

export const skills: Skill[] = [
  { name: "Python", depth: "near", x: 34.0, y: 24.5, icon: "python.svg" },
  { name: "JavaScript", depth: "near", x: 52.4, y: 42.5, icon: "javascript.svg" },
  { name: "Java", depth: "mid", x: 69.9, y: 19.5, icon: "java.svg" },
  { name: "C", depth: "far", x: 17.5, y: 30.4, icon: "c.svg" },
  { name: "Git", depth: "far", x: 84.1, y: 41.3, icon: "github.svg" },
  { name: "HTML", depth: "mid", x: 26.6, y: 67.5, icon: "html5.svg" },
  { name: "C++", depth: "mid", x: 74.1, y: 69.8, icon: "cplusplus.svg" },
  { name: "Data structures", depth: "mid", x: 46.6, y: 84.0, icon: "databricks.svg" },
];

export const links: [string, string][] = [
  ["C", "C++"],
  ["C", "Python"],
  ["HTML", "JavaScript"],
  ["Python", "Data structures"],
  ["Java", "C++"],
  ["JavaScript", "Git"],
  ["Java", "JavaScript"],
  ["C++", "Data structures"],
];