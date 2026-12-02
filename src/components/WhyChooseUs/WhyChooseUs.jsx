import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { whyContent } from "./whyData";
import { EASE, fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="why">
      <div className="why__frame">
        {/* Header */}
        <motion.header
          className="why__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="why__eyebrow" variants={fadeUp}>
            {whyContent.eyebrow}
          </motion.p>

          <motion.h2
            className="why__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {whyContent.title.map((line, li) => (
              <span className="why__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="why__word-mask" key={wi}>
                    <motion.span
                      className={`why__word ${line.accent ? "is-accent" : ""}`}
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
        <div className="why__body">
          {/* Left — reasons */}
          <motion.ul
            className="why__list"
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {whyContent.reasons.map((r, i) => {
              const isActive = activeIndex === i;
              return (
                <motion.li
                  key={r.index}
                  className={`why__item ${isActive ? "is-active" : ""}`}
                  variants={fadeUp}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                >
                  <div className="why__item-head">
                    <span className="why__index">{r.index}</span>
                    <span className="why__item-title">{r.title}</span>
                    <motion.span
                      className="why__item-icon"
                      animate={{
                        backgroundColor: isActive ? "var(--ink)" : "transparent",
                        color: isActive ? "#fff" : "var(--ink)",
                        rotate: isActive ? 45 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    >
                      <ArrowUpRight size={18} strokeWidth={1.8} />
                    </motion.span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="why__item-body"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <p className="why__item-text">{r.text}</p>
                        <span className="why__item-tag">{r.tag}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {i < whyContent.reasons.length - 1 && (
                    <span className="why__rule" />
                  )}
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Right — about + story */}
          <motion.aside
            className="why__about"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="why__about-label">{whyContent.about.label}</span>
            <p className="why__about-text">{whyContent.about.text}</p>

            <Link to={whyContent.about.href} className="why__about-cta">
              <span>{whyContent.about.cta}</span>
              <motion.span
                className="why__about-icon"
                whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <ArrowUpRight size={20} strokeWidth={1.8} />
              </motion.span>
            </Link>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}