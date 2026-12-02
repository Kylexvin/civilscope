import project6 from "../../assets/images/projects/project-6.jpg";
import project7 from "../../assets/images/projects/project-7.jpg";
import project8 from "../../assets/images/projects/project-8.jpg";

export const featuredContent = {
  eyebrow: "Featured Projects",
  title: [
    { words: ["Civilscope"] },
    { words: ["Engineering", "Projects"], accent: true },
  ],
  cta: "View All Projects",
  href: "/projects",
};

export const featuredProjects = [
  {
    id: "javan-hostels",
    category: "Construction & Road Works",
    title: "Proposed Javan Hostels",
    location: "Kisumu, Kenya",
    desc: "Developing high-standard residential infrastructure including foundational engineering, modern structural design, and critical road access works.",
    image: project6,
    href: "/projects",
    featured: true,
    year: "2024",
    scope: ["Foundations", "Structural", "Road Access"],
  },
  {
    id: "turkana-borehole",
    category: "Water & Sanitation",
    title: "Borehole Drilling",
    location: "Turkana, Kenya",
    desc: "Providing sustainable clean water systems by successfully drilling and equipping essential deep-water boreholes to support local communities.",
    image: project7,
    href: "/projects",
    featured: false,
    year: "2023",
    scope: ["Drilling", "Equipping", "Community"],
  },
  {
    id: "busia-consultancy",
    category: "Consultancy",
    title: "EA Public Participation",
    location: "Busia, Kenya",
    desc: "Conducting public participation during an Environmental Audit to secure compliance and localized alignment.",
    image: project8,
    href: "/projects",
    featured: false,
    year: "2023",
    scope: ["Environmental Audit", "Compliance"],
  },
];