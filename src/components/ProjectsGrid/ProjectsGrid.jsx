import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gridCategories, gridProjects } from "./projectsGridData";
import { fadeUp, scrollContainer } from "../../lib/variants";
import "./ProjectsGrid.css";

export default function ProjectsGrid({ activeCategory = "all", onCategoryChange }) {
  const [filter, setFilter] = useState(activeCategory);

  useEffect(() => {
    setFilter(activeCategory);
  }, [activeCategory]);

  const filtered = useMemo(() => {
    if (filter === "all") return gridProjects;
    return gridProjects.filter((p) => p.category === filter);
  }, [filter]);

  const handleFilter = (key) => {
    setFilter(key);
    if (onCategoryChange) onCategoryChange(key);
  };

  return (
    <section id="projects" className="pg">
      <div className="pg__frame">
        {/* Header */}
        <motion.header
          className="pg__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="pg__eyebrow" variants={fadeUp}>
            Our Portfolio
          </motion.p>
          <motion.h2
            className="pg__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { words: ["Selected", "work"] },
              { words: ["across", "Kenya."], accent: true },
            ].map((line, li) => (
              <span className="pg__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="pg__word-mask" key={wi}>
                    <motion.span
                      className={`pg__word ${line.accent ? "is-accent" : ""}`}
                      variants={fadeUp}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>
        </motion.header>

        {/* Filter chips */}
        <motion.div
          className="pg__filters"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {gridCategories.map((c) => (
            <motion.button
              key={c.key}
              className={`pg__chip ${filter === c.key ? "is-active" : ""}`}
              onClick={() => handleFilter(c.key)}
              variants={fadeUp}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="pg__chip-label">{c.label}</span>
              <span className="pg__chip-count">{c.count}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="pg__grid"
          initial={false}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.id}
                className={`pg__card pg__card--${p.size}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={p.href} className="pg__card-link">
                  <div className="pg__card-media">
                    <div
                      className="pg__card-img"
                      style={{ backgroundImage: `url(${p.image})` }}
                    />
                    <div className="pg__card-veil" />

                    <span className="pg__card-year">{p.year}</span>
                    <span className="pg__card-arrow">
                      <ArrowUpRight size={20} strokeWidth={1.8} />
                    </span>
                  </div>

                  <div className="pg__card-body">
                    <span className="pg__card-cat">{p.categoryLabel}</span>
                    <h3 className="pg__card-title">{p.title}</h3>
                    <span className="pg__card-loc">{p.location}</span>
                    {p.size !== "normal" && (
                      <p className="pg__card-desc">{p.desc}</p>
                    )}
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="pg__empty">
            <p>No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}