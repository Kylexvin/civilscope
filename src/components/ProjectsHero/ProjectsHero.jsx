import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import CountUp from "../Hero/CountUp";
import { projectsHeroContent, spotlight, categories, heroStats } from "./projectsHeroData";
import "./ProjectsHero.css";

const EASE = [0.22, 1, 0.36, 1];
const INTERVAL = 5000;
const pad = (n) => String(n).padStart(2, "0");

const cardIn = (delay) => ({
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE, delay } },
});

export default function ProjectsHero({ onSelectCategory }) {
  const ref = useRef(null);
  const [active, setActive] = useState("all");
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % spotlight.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index]);

  const handleSelect = (key) => {
    setActive(key);
    if (onSelectCategory) onSelectCategory(key);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const { eyebrow, title, text, bg } = projectsHeroContent;
  const s = spotlight[index];

  return (
    <section className="projects-hero" ref={ref}>
      <div className="projects-hero__frame">
        <motion.div
          className="projects-hero__media"
          style={{ y: mediaY, backgroundImage: `url(${bg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="projects-hero__veil" />

        <motion.div
          className="projects-hero__content"
          variants={scrollContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="projects-hero__eyebrow" variants={fadeUp}>
            {eyebrow}
          </motion.p>

          <motion.h1
            className="projects-hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {title.map((line, li) => (
              <span className="projects-hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="projects-hero__word-mask" key={wi}>
                    <motion.span
                      className={`projects-hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p className="projects-hero__text" variants={fadeUp}>
            {text}
          </motion.p>

          {/* <motion.div className="projects-hero__actions" variants={fadeUp}>
            <motion.a
              href="#projects"
              className="projects-hero__btn"
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
            >
              <span>Browse projects</span>
              <motion.span
                style={{ display: "grid" }}
                variants={{ rest: { y: 0 }, hover: { y: 3 } }}
              >
                <ArrowDown size={20} />
              </motion.span>
            </motion.a>

            <motion.div initial="rest" whileHover="hover" whileTap={{ scale: 0.97 }}>
              <Link to="/quote" className="projects-hero__link">
                <span>Start your project</span>
                <motion.span
                  style={{ display: "grid" }}
                  variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }}
                >
                  <ArrowUpRight size={20} />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div> */}
        </motion.div>

        {/* Top-right spotlight */}
        <motion.div
          className="projects-hero__spot"
          initial={{ opacity: 0, y: -30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1 }}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={s.id}
              className="projects-hero__spot-img"
              style={{ backgroundImage: `url(${s.image})` }}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </AnimatePresence>
          <div className="projects-hero__spot-shade" />

          <div className="projects-hero__spot-top">
            <span className="projects-hero__spot-tag">Spotlight</span>
            <span className="projects-hero__spot-count">
              {pad(index + 1)} / {pad(spotlight.length)}
            </span>
          </div>

          <Link to="/projects" className="projects-hero__spot-bottom">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <h3 className="projects-hero__spot-title">{s.title}</h3>
                <p className="projects-hero__spot-meta">
                  {s.category} · {s.location}
                </p>
              </motion.div>
            </AnimatePresence>
            <span className="projects-hero__spot-arrow">
              <ArrowUpRight size={20} />
            </span>
          </Link>

          <div className="projects-hero__spot-progress">
            <motion.span
              key={index}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* Bottom cards */}
        <div className="projects-hero__cards">
          <motion.div
            className="projects-hero__glass projects-hero__filters"
            variants={cardIn(1.1)}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          >
            <span className="projects-hero__card-label">Browse by sector</span>
            <ul className="projects-hero__chips">
              {categories.map((c) => (
                <li key={c.key}>
                  <button
                    className={`chip ${active === c.key ? "is-active" : ""}`}
                    onClick={() => handleSelect(c.key)}
                  >
                    {active === c.key && (
                      <motion.span
                        layoutId="chip-pill"
                        className="chip__pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="chip__label">{c.label}</span>
                    <span className="chip__count">{c.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="projects-hero__glass projects-hero__stats"
            variants={cardIn(1.25)}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          >
            {heroStats.map((st) => (
              <div className="projects-hero__stat" key={st.label}>
                <strong className="projects-hero__stat-value">
                  <CountUp to={st.value} suffix={st.suffix} delay={1.4} />
                </strong>
                <span className="projects-hero__stat-label">{st.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}