import { MessageCircle, Calculator, Clock } from "lucide-react";
import heroBg from "../../assets/images/hero/hero.jpg"; // swap for your quote image

export const quoteHeroContent = {
  eyebrow: "Civilscope Engineering — Start a Project",
  title: [{ words: ["Request", "a"] }, { words: ["Quote."], accent: true }],
  text: "Get a comprehensive quote and expert consultation on your next engineering project, covering infrastructure, planning, structural design and feasibility works.",
  bg: heroBg,
};

export const assurances = [
  { id: "01", title: "Certified Engineers" },
  { id: "02", title: "On-Time Delivery & Strict Compliance" },
  { id: "03", title: "Detailed Cost Estimations & Project Timelines" },
];

export const quotePerks = [
  {
    id: 1,
    icon: MessageCircle,
    title: "Free Consultation",
    desc: "A complimentary 20-minute consultation for every new project enquiry.",
  },
  {
    id: 2,
    icon: Calculator,
    title: "Detailed Estimates",
    desc: "Cost estimations and project timelines tailored to your scope.",
  },
  {
    id: 3,
    icon: Clock,
    title: "Fast Response",
    desc: "Our team gets back to you within 24 hours.",
  },
];