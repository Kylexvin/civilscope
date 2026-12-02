import project1 from "../../assets/images/projects/project-1.jpg";
import project2 from "../../assets/images/projects/project-2.jpg";
import project3 from "../../assets/images/projects/project-3.jpg";
import project4 from "../../assets/images/projects/project-4.jpg";
import project5 from "../../assets/images/projects/project-5.jpg";
import project6 from "../../assets/images/projects/project-6.jpg";

export const gridCategories = [
  { key: "all", label: "All", count: 6 },
  { key: "construction", label: "Construction", count: 2 },
  { key: "water", label: "Water & Sanitation", count: 2 },
  { key: "roads", label: "Roads & Bridges", count: 1 },
  { key: "consultancy", label: "Consultancy", count: 1 },
];

export const gridProjects = [
  {
    id: "javan-hostels",
    category: "construction",
    categoryLabel: "Construction & Road Works",
    title: "Proposed Javan Hostels",
    location: "Kisumu, Kenya",
    year: "2024",
    desc: "High-standard residential infrastructure including foundational engineering, modern structural design, and critical road access works.",
    image: project1,
    size: "large",
    href: "/projects/javan-hostels",
  },
  {
    id: "turkana-borehole",
    category: "water",
    categoryLabel: "Water & Sanitation",
    title: "Borehole Drilling",
    location: "Turkana, Kenya",
    year: "2023",
    desc: "Sustainable clean water systems delivered through drilling and equipping deep-water boreholes for local communities.",
    image: project2,
    size: "normal",
    href: "/projects/turkana-borehole",
  },
  {
    id: "busia-audit",
    category: "consultancy",
    categoryLabel: "Consultancy",
    title: "EA Public Participation",
    location: "Busia, Kenya",
    year: "2023",
    desc: "Public participation during an Environmental Audit to secure compliance and localized alignment.",
    image: project3,
    size: "normal",
    href: "/projects/busia-audit",
  },
  {
    id: "highland-bridge",
    category: "roads",
    categoryLabel: "Roads & Bridges",
    title: "Highland Bridge Crossing",
    location: "Eldoret, Kenya",
    year: "2022",
    desc: "Two-span bridge delivered ahead of schedule with full structural load certification.",
    image: project4,
    size: "wide",
    href: "/projects/highland-bridge",
  },
  {
    id: "estate-phase-ii",
    category: "construction",
    categoryLabel: "Construction",
    title: "Estate Phase II",
    location: "Nakuru, Kenya",
    year: "2022",
    desc: "Forty-unit residential development with roads, drainage, and landscaped common areas.",
    image: project5,
    size: "normal",
    href: "/projects/estate-phase-ii",
  },
  {
    id: "water-reticulation",
    category: "water",
    categoryLabel: "Water & Sanitation",
    title: "Rural Water Reticulation",
    location: "Siaya, Kenya",
    year: "2021",
    desc: "Community-scale reticulation network connecting 4,000+ households to a reliable piped water supply.",
    image: project6,
    size: "normal",
    href: "/projects/water-reticulation",
  },
];