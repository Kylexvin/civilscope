import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import { quoteHeroContent, assurances, quotePerks } from "./quoteHeroData";
import "./QuoteHero.css";

const EASE = [0.22, 1, 0.36, 1];

const cardsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 1.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

export default function QuoteHero() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % assurances.length), 2800);
    return () => clearInterval(id);
  }, []);

  const { eyebrow, title, text, bg } = quoteHeroContent;

  return (
    <section className="quote-hero" ref={ref}>
      <div className="quote-hero__frame">
        <motion.div
          className="quote-hero__media"
          style={{ y: mediaY, backgroundImage: `url(${bg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="quote-hero__veil" />

        <motion.div
          className="quote-hero__content"
          variants={scrollContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="quote-hero__eyebrow" variants={fadeUp}>
            {eyebrow}
          </motion.p>

          <motion.h1
            className="quote-hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {title.map((line, li) => (
              <span className="quote-hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="quote-hero__word-mask" key={wi}>
                    <motion.span
                      className={`quote-hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p className="quote-hero__text" variants={fadeUp}>
            {text}
          </motion.p>
        </motion.div>

        {/* Top-right: every quote includes */}
        <motion.div
          className="quote-hero__assure"
          initial={{ opacity: 0, y: -30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1 }}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          <span className="quote-hero__assure-label">Every quote includes</span>

          <ol className="quote-hero__assure-list">
            {assurances.map((a, i) => {
              const on = i === active;
              return (
                <li
                  key={a.id}
                  className={`astep ${on ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                >
                  {on && (
                    <motion.span
                      layoutId="quote-assure-pill"
                      className="astep__pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="astep__num">{a.id}</span>
                  <span className="astep__title">{a.title}</span>
                </li>
              );
            })}
          </ol>
        </motion.div>

        {/* Bottom perks */}
        <motion.div
          className="quote-hero__cards"
          variants={cardsContainer}
          initial="hidden"
          animate="show"
        >
          {quotePerks.map((p) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.id}
                className="quote-hero__glass qcard"
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
              >
                <div className="qcard__top">
                  <motion.span
                    className="qcard__icon"
                    whileHover={{ rotate: -8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <Icon size={24} strokeWidth={1.6} />
                  </motion.span>
                  <span className="qcard__num">0{p.id}</span>
                </div>
                <div>
                  <h3 className="qcard__title">{p.title}</h3>
                  <p className="qcard__desc">{p.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}