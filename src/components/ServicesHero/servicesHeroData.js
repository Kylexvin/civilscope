import { HardHat, Droplets, ClipboardCheck } from "lucide-react";
import heroBg from "../../assets/images/projects/project-1.jpg"; // swap for your services image

export const servicesHeroContent = {
  eyebrow: "Civilscope Engineering — What We Do",
  title: [{ words: ["Our", "Core"] }, { words: ["Services."], accent: true }],
  text: "From construction and road works to water systems and expert consultancy, we support every project phase, from concept to completion.",
  bg: heroBg,
};

export const coreServices = [
  {
    id: 1,
    icon: HardHat,
    title: "Construction & Road Works",
    desc: "Buildings, road development, rehabilitation and maintenance built for durability.",
  },
  {
    id: 2,
    icon: Droplets,
    title: "Water Works",
    desc: "Boreholes, supply systems, pipelines, storage and rehabilitation of existing systems.",
  },
  {
    id: 3,
    icon: ClipboardCheck,
    title: "Consultancy Services",
    desc: "EIA and audits, architectural and structural design, planning and site supervision.",
  },
];

export const processSteps = [
  { id: "01", title: "Consultation & Planning" },
  { id: "02", title: "Design & Engineering" },
  { id: "03", title: "Execution & Delivery" },
];