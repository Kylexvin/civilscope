import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredContent, featuredProjects } from "./projectsData";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./FeaturedProjects.css";

const Card = ({ project, index, large }) => (
  <motion.article
    className={`fp-card ${large ? "fp-card--large" : ""}`}
    variants={fadeUp}
  >
    <Link to={project.href} className="fp-card__link">
      <div className="fp-card__media">
        <div
          className="fp-card__image"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="fp-card__veil" />
        <span className="fp-card__year">{project.year}</span>
        <motion.span
          className="fp-card__arrow"
          whileHover={{ rotate: 45, backgroundColor: "var(--accent)", color: "#fff" }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <ArrowUpRight size={large ? 22 : 18} strokeWidth={1.8} />
        </motion.span>
      </div>

      <div className="fp-card__body">
        <span className="fp-card__category">{project.category}</span>
        <h3 className="fp-card__title">{project.title}</h3>
        <span className="fp-card__location">{project.location}</span>

        {large && (
          <>
            <p className="fp-card__desc">{project.desc}</p>
            <ul className="fp-card__scope">
              {project.scope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Link>
  </motion.article>
);

export default function FeaturedProjects() {
  const large = featuredProjects.find((p) => p.featured);
  const rest = featuredProjects.filter((p) => !p.featured);

  return (
    <section className="fp">
      <div className="fp__frame">
        {/* Header */}
        <motion.header
          className="fp__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="fp__eyebrow" variants={fadeUp}>
            {featuredContent.eyebrow}
          </motion.p>

          <motion.h2
            className="fp__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {featuredContent.title.map((line, li) => (
              <span className="fp__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="fp__word-mask" key={wi}>
                    <motion.span
                      className={`fp__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>
        </motion.header>

        {/* Body */}
        <motion.div
          className="fp__body"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {large && <Card project={large} large />}
          <div className="fp__rest">
            {rest.map((p) => (
              <Card key={p.id} project={p} />
            ))}
          </div>
        </motion.div>

        {/* CTA strip */}
        <motion.div
          className="fp__footer"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <Link to={featuredContent.href} className="fp__cta">
            <span>{featuredContent.cta}</span>
            <motion.span
              className="fp__cta-icon"
              whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <ArrowUpRight size={20} strokeWidth={1.8} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}