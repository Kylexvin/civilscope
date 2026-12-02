import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./ContactFaq.css";

const EASE = [0.22, 1, 0.36, 1];

const FAQS = [
  {
    q: "How quickly can you begin a new project?",
    a: "Typically within 2–4 weeks of contract signing. We conduct initial site assessments and feasibility reviews before mobilisation.",
  },
  {
    q: "Do you offer free initial consultations?",
    a: "Yes. We offer a complimentary 20-minute consultation for all new project enquiries to understand your requirements.",
  },
  {
    q: "Which regions do you operate in?",
    a: "We primarily operate across Kenya and East Africa — including Uganda, Tanzania, Rwanda, and Ethiopia.",
  },
  {
    q: "What documents are needed to start a project?",
    a: "Typically a site survey report, title deed, project brief, and any existing drawings. Our team will guide you through the requirements.",
  },
  {
    q: "Are you registered with the Engineers Board of Kenya?",
    a: "Yes. Civilscope Engineering is fully registered with EBK and the National Construction Authority (NCA).",
  },
];

export default function ContactFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq">
      <div className="faq__frame">
        <motion.div
          className="faq__intro"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        >
          <motion.p className="faq__eyebrow" variants={fadeUp}>
            FAQs
          </motion.p>

          <motion.h2
            className="faq__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { words: ["Common"] },
              { words: ["Questions."], accent: true },
            ].map((line, li) => (
              <span className="faq__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="faq__word-mask" key={wi}>
                    <motion.span
                      className={`faq__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.span
            className="faq__rule"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
            }}
          />

          <motion.p className="faq__lead" variants={fadeUp}>
            Can't find what you're looking for? Reach out directly and we'll be happy to help.
          </motion.p>
        </motion.div>

        <ul className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                className={`faq__item ${isOpen ? "is-open" : ""}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
              >
                <button
                  className="faq__btn"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq__num">0{i + 1}</span>
                  <span className="faq__q">{f.q}</span>
                  <motion.span
                    className="faq__icon"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className="faq__a">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}