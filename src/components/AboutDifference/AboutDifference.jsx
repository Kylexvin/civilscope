import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { differenceContent } from "./aboutDifferenceData";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./AboutDifference.css";

export default function AboutDifference() {
  return (
    <section className="diff">
      <div className="diff__frame">
        {/* Header */}
        <motion.header
          className="diff__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="diff__eyebrow" variants={fadeUp}>
            {differenceContent.eyebrow}
          </motion.p>

          <motion.h2
            className="diff__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {differenceContent.title.map((line, li) => (
              <span className="diff__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="diff__word-mask" key={wi}>
                    <motion.span
                      className={`diff__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.p className="diff__intro" variants={fadeUp}>
            {differenceContent.intro}
          </motion.p>
        </motion.header>

        {/* Reasons */}
        <motion.div
          className="diff__grid"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {differenceContent.items.map((item) => (
            <motion.div key={item.title} className="diff__card" variants={fadeUp}>
              <span className="diff__icon">
                <Check size={18} strokeWidth={2} />
              </span>
              <span className="diff__card-title">{item.title}</span>
              <p className="diff__card-text">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="diff__cta"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h3 className="diff__cta-title" variants={fadeUp}>
            {differenceContent.cta.title}
          </motion.h3>
          <motion.p className="diff__cta-text" variants={fadeUp}>
            {differenceContent.cta.text}
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link to={differenceContent.cta.href} className="diff__cta-btn">
              <span>{differenceContent.cta.button}</span>
              <motion.span
                className="diff__cta-icon"
                whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <ArrowUpRight size={20} strokeWidth={1.8} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}