import project1 from "../../assets/images/projects/project-1.jpg";
import project9 from "../../assets/images/projects/project-9.jpg";
import project10 from "../../assets/images/projects/project-10.jpg";
import project4 from "../../assets/images/projects/project-11.jpg";
// import project3 from "../../assets/images/projects/project-5.jpg";
// import project2 from "../../assets/images/projects/project-6.jpg";

export const servicesContent = {
  eyebrow: "Our Services",
  title: [
    { words: ["What", "we", "build"], accent: false },
    { words: ["&", "engineer"], accent: true },
  ],
  text: "From groundwork to finishing — structural, civil, and consultancy work delivered under one roof.",
  footerLabel: "Our Services",
  footerHref: "/services",
};

export const services = [
  {
    id: "building",
    index: "01",
    title: "Building & Construction",
    blurb: "Residential, commercial, and industrial builds — from foundations to handover.",
    tags: ["Residential", "Commercial", "Industrial"],
    image: project1,
    href: "/services",
  },
  {
    id: "water",
    index: "02",
    title: "Water & Sanitation",
    blurb: "Boreholes, treatment plants, reticulation, and drainage systems designed for longevity.",
    tags: ["Boreholes", "Treatment", "Reticulation"],
    image: project9,
    href: "/services",
  },
  {
    id: "roads",
    index: "03",
    title: "Roads & Bridges",
    blurb: "Transport infrastructure — grading, paving, culverts, and structural crossings.",
    tags: ["Grading", "Paving", "Bridges"],
    image: project10,
    href: "/services",
  },
  {
    id: "consultancy",
    index: "04",
    title: "Consultancy",
    blurb: "Feasibility, design, BOQs, and site supervision from a team that also builds.",
    tags: ["Feasibility", "Design", "Supervision"],
    image: project4,
    href: "/services",
  },
];