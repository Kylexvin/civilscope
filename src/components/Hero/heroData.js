import { Building2, HardHat, Award } from "lucide-react";

import heroBg from "../../assets/images/hero/hero.jpg";
import project1 from "../../assets/images/projects/project-1.jpg";
import project2 from "../../assets/images/projects/project-2.jpg";
import project3 from "../../assets/images/projects/project-3.jpg";
import project4 from "../../assets/images/projects/project-4.jpg";

export const heroContent = {
  eyebrow: "Civil — Structural — Building Works",
  title: [{ words: ["Structures", "Built"] }, { words: ["To", "Last."], accent: true }],
  //text: "Civilscope Engineering delivers civil, structural and building works with precision, safety and schedule discipline — from first survey to final handover.",
  bg: heroBg,
};

export const keywords = ["Reliable", "Durable", "Safe", "Precise"];

export const featuredProjects = [
  {
    id: 1,
    title: "Riverside Commercial Complex",
    category: "Commercial",
    location: "Nairobi",
    desc: "Multi-storey mixed-use complex with a reinforced concrete core and glazed façade.",
    image: project1,
  },
  {
    id: 2,
    title: "Highland Bridge Crossing",
    category: "Infrastructure",
    location: "Eldoret",
    desc: "Two-span bridge delivered ahead of schedule with full structural load certification.",
    image: project2,
  },
  {
    id: 3,
    title: "Estate Phase II",
    category: "Residential",
    location: "Nakuru",
    desc: "Forty-unit residential development with roads, drainage and landscaped common areas.",
    image: project3,
  },
  {
    id: 4,
    title: "Industrial Warehouse Park",
    category: "Industrial",
    location: "Mombasa",
    desc: "Steel-frame warehousing with heavy-duty slabs and integrated loading bays.",
    image: project4,
  },
];

export const stats = [
  { id: 1, icon: Building2, value: 250, suffix: "+", label: "Projects delivered" },
  { id: 2, icon: HardHat, value: 120, suffix: "+", label: "Engineers & crew" },
  { id: 3, icon: Award, value: 15, suffix: "+", label: "Years of experience" },
];

export const cta = {
  title: "Bring your vision to life",
  sub: "Book a free site consultation",
  image: project2,
  to: "/quote",
};