import { motion } from "framer-motion";
import { storyContent } from "./aboutStoryData";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./AboutStory.css";

export default function AboutStory() {
  return (
    <section className="story">
      <div className="story__frame">
        {/* Header + paragraphs */}
        <motion.header
          className="story__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="story__eyebrow" variants={fadeUp}>
            {storyContent.eyebrow}
          </motion.p>

          <motion.h2
            className="story__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {storyContent.title.map((line, li) => (
              <span className="story__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="story__word-mask" key={wi}>
                    <motion.span
                      className={`story__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.div className="story__body" variants={fadeUp}>
            {storyContent.paragraphs.map((p, i) => (
              <p key={i} className="story__paragraph">
                {p}
              </p>
            ))}
          </motion.div>
        </motion.header>

        {/* Milestones */}
        <motion.div
          className="story__milestones"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h3 className="story__milestones-title" variants={fadeUp}>
            {storyContent.milestonesTitle}
          </motion.h3>

          <div className="story__track">
            {storyContent.milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className="story__milestone"
                variants={fadeUp}
              >
                <div className="story__milestone-dot" />
                <span className="story__milestone-year">{m.year}</span>
                <span className="story__milestone-name">{m.title}</span>
                <p className="story__milestone-text">{m.text}</p>
                {i < storyContent.milestones.length - 1 && (
                  <span className="story__milestone-line" aria-hidden="true" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}