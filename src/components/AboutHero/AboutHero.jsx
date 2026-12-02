import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, } from "lucide-react";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import CountUp from "../Hero/CountUp";
import { storyContent } from "../AboutHero/aboutStoryData";
import heroBg from "../../assets/images/hero/hero_2.jpg"; // swap for your about image
import "./AboutHero.css";

const EASE = [0.22, 1, 0.36, 1];

const cardIn = (delay) => ({
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE, delay },
  },
});

const stats = [
  { value: 100, suffix: "+", label: "Projects delivered" },
  { value: 30, suffix: "+", label: "Infrastructure works" },
  { value: 9, suffix: "", label: "Years of practice" },
];

export default function AboutHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  const { milestones } = storyContent;

  return (
    <section className="about-hero" ref={ref}>
      <div className="about-hero__frame">
        <motion.div
          className="about-hero__media"
          style={{ y: mediaY, backgroundImage: `url(${heroBg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="about-hero__veil" />

        <motion.div
          className="about-hero__content"
          variants={scrollContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="about-hero__eyebrow" variants={fadeUp}>
            Civilscope Engineering — Our Story
          </motion.p>

          <motion.h1
            className="about-hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { words: ["Building", "Dreams,"] },
              { words: ["Crafting", "Futures."], accent: true },
            ].map((line, li) => (
              <span className="about-hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="about-hero__word-mask" key={wi}>
                    <motion.span
                      className={`about-hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          {/* <motion.p className="about-hero__text" variants={fadeUp}>
            From humble beginnings to a leading multidisciplinary engineering firm
            — our journey is built on integrity, innovation, and an unwavering
            commitment to excellence.
          </motion.p> */}
{/* 
          <motion.div className="about-hero__actions" variants={fadeUp}>
            <motion.a
              href="#story"
              className="about-hero__btn"
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
            >
              <span>Read our story</span>
              <motion.span
                style={{ display: "grid" }}
                variants={{ rest: { y: 0 }, hover: { y: 3 } }}
              >
                <ArrowDown size={20} />
              </motion.span>
            </motion.a>
          </motion.div> */}
        </motion.div>

        {/* Top-right CTA */}
        <motion.div
          className="about-hero__cta"
          initial={{ opacity: 0, y: -30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1 }}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          <Link to="/projects" className="about-hero__cta-link">
            <div className="about-hero__cta-top">
              <span className="about-hero__cta-tag">Our Work</span>
              <span className="about-hero__cta-arrow">
                <ArrowUpRight size={22} />
              </span>
            </div>
            <div>
              <h3 className="about-hero__cta-title">See what we've built</h3>
              <p className="about-hero__cta-sub">Browse completed projects</p>
            </div>
          </Link>
        </motion.div>

        {/* Bottom cards */}
        <div className="about-hero__cards">
          <motion.div
            className="about-hero__glass about-hero__timeline"
            variants={cardIn(1.1)}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          >
            <span className="about-hero__card-label">Our Milestones</span>
            <div className="mini-tl">
              <span className="mini-tl__track" />
              <motion.span
                className="mini-tl__fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, ease: EASE, delay: 1.6 }}
              />
              <ul className="mini-tl__list">
                {milestones.map((m, i) => (
                  <motion.li
                    key={m.year}
                    className="mini-tl__item"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 1.5 + i * 0.15 }}
                  >
                    <span className="mini-tl__year">{m.year}</span>
                    <motion.span
                      className="mini-tl__dot"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 16,
                        delay: 1.6 + i * 0.3,
                      }}
                    />
                    <span className="mini-tl__title">{m.title}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="about-hero__glass about-hero__stats"
            variants={cardIn(1.25)}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          >
            {stats.map((s) => (
              <div className="about-hero__stat" key={s.label}>
                <strong className="about-hero__stat-value">
                  <CountUp to={s.value} suffix={s.suffix} delay={1.4} />
                </strong>
                <span className="about-hero__stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}