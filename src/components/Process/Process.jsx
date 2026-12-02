import { motion } from "framer-motion";
import { processContent, processSteps } from "./processData";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./Process.css";

export default function Process() {
  return (
    <section className="process">
      <div className="process__frame">
        <motion.header
          className="process__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="process__eyebrow" variants={fadeUp}>
            {processContent.eyebrow}
          </motion.p>

          <motion.h2
            className="process__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {processContent.title.map((line, li) => (
              <span className="process__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="process__word-mask" key={wi}>
                    <motion.span
                      className={`process__word ${line.accent ? "is-accent" : ""}`}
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

        <motion.div
          className="process__steps"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {processSteps.map((s, i) => (
            <motion.div
              key={s.id}
              className="process__step"
              variants={fadeUp}
            >
              <div className="process__step-top">
                <span className="process__step-num">{s.id}</span>
                {i < processSteps.length - 1 && (
                  <span className="process__step-line" aria-hidden="true" />
                )}
              </div>
              <h3 className="process__step-title">{s.title}</h3>
              <p className="process__step-text">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}