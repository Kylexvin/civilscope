import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { valuesContent } from "./aboutValuesData";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./AboutValues.css";

export default function AboutValues() {
  return (
    <section className="values">
      <div className="values__frame">
        {/* Header */}
        <motion.header
          className="values__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="values__eyebrow" variants={fadeUp}>
            {valuesContent.eyebrow}
          </motion.p>

          <motion.h2
            className="values__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {valuesContent.title.map((line, li) => (
              <span className="values__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="values__word-mask" key={wi}>
                    <motion.span
                      className={`values__word ${line.accent ? "is-accent" : ""}`}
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

        {/* Mission + Vision */}
        <motion.div
          className="values__mv"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div className="values__mv-card" variants={fadeUp}>
            <span className="values__mv-label">{valuesContent.mission.label}</span>
            <p className="values__mv-text">{valuesContent.mission.text}</p>
          </motion.div>

          <motion.div className="values__mv-card" variants={fadeUp}>
            <span className="values__mv-label">{valuesContent.vision.label}</span>
            <p className="values__mv-text">{valuesContent.vision.text}</p>
          </motion.div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          className="values__core"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span className="values__core-label" variants={fadeUp}>
            {valuesContent.coreValuesTitle}
          </motion.span>
          <div className="values__core-list">
            {valuesContent.coreValues.map((v) => (
              <motion.span key={v} className="values__core-item" variants={fadeUp}>
                {v}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Accreditations */}
        <motion.div
          className="values__accred"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h3 className="values__accred-title" variants={fadeUp}>
            {valuesContent.accreditationsTitle}
          </motion.h3>

          <div className="values__accred-grid">
            {valuesContent.accreditations.map((a) => (
              <motion.div key={a.title} className="values__accred-card" variants={fadeUp}>
                <span className="values__accred-icon">
                  <Check size={18} strokeWidth={2} />
                </span>
                <div>
                  <span className="values__accred-name">{a.title}</span>
                  <p className="values__accred-text">{a.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="values__stats"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {valuesContent.stats.map((s) => (
            <motion.div key={s.label} className="values__stat" variants={fadeUp}>
              <span className="values__stat-value">{s.value}</span>
              <span className="values__stat-label">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}