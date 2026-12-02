import { useState } from "react";
import ProjectsHero from "../components/ProjectsHero/ProjectsHero";
import ProjectsGrid from "../components/ProjectsGrid/ProjectsGrid";

export default function Projects() {
  const [category, setCategory] = useState("all");

  return (
    <>
      <ProjectsHero onSelectCategory={setCategory} />
      <ProjectsGrid activeCategory={category} onCategoryChange={setCategory} />
    </>
  );
}