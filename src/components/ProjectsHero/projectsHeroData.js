import heroBg from "../../assets/images/projects/project-12.jpg"; // swap for your projects image
import project1 from "../../assets/images/projects/project-1.jpg";
import project2 from "../../assets/images/projects/project-2.jpg";
import project3 from "../../assets/images/projects/project-3.jpg";
import project4 from "../../assets/images/projects/project-4.jpg";

export const projectsHeroContent = {
  eyebrow: "Civilscope Engineering — Our Work",
  title: [{ words: ["Projects", "That"] }, { words: ["Stand", "Tall."], accent: true }],
  //text: "From water and sanitation to roads and buildings, explore the projects we've delivered across Kenya, each built with precision, safety and lasting quality.",
  bg: heroBg,
};

export const spotlight = [
  { id: 1, title: "Riverside Commercial Complex", category: "Buildings", location: "Nairobi", image: project1 },
  { id: 2, title: "Highland Bridge Crossing", category: "Roads & Infrastructure", location: "Eldoret", image: project2 },
  { id: 3, title: "Estate Phase II", category: "Civil Construction", location: "Nakuru", image: project3 },
  { id: 4, title: "Industrial Warehouse Park", category: "Buildings", location: "Mombasa", image: project4 },
];

export const categories = [
  { key: "all", label: "All", count: 100 },
  { key: "civil", label: "Civil Construction", count: 40 },
  { key: "water", label: "Water & Sanitation", count: 28 },
  { key: "roads", label: "Roads", count: 32 },
];

export const heroStats = [
  { value: 100, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "", label: "Core sectors" },
  { value: 9, suffix: "", label: "Years of practice" },
];