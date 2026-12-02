import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import { servicesHeroContent, coreServices, processSteps } from "./servicesHeroData";
import "./ServicesHero.css";

const EASE = [0.22, 1, 0.36, 1];

const cardsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 1.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

export default function ServicesHero() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % processSteps.length), 2800);
    return () => clearInterval(id);
  }, []);

  const { eyebrow, title, text, bg } = servicesHeroContent;

  return (
    <section className="services-hero" ref={ref}>
      <div className="services-hero__frame">
        <motion.div
          className="services-hero__media"
          style={{ y: mediaY, backgroundImage: `url(${bg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="services-hero__veil" />

        <motion.div
          className="services-hero__content"
          variants={scrollContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="services-hero__eyebrow" variants={fadeUp}>
            {eyebrow}
          </motion.p>

          <motion.h1
            className="services-hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {title.map((line, li) => (
              <span className="services-hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="services-hero__word-mask" key={wi}>
                    <motion.span
                      className={`services-hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p className="services-hero__text" variants={fadeUp}>
            {text}
          </motion.p>
        </motion.div>

        {/* Top-right: working process */}
        <motion.div
          className="services-hero__process"
          initial={{ opacity: 0, y: -30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1 }}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          <span className="services-hero__process-label">Our Working Process</span>

          <ol className="services-hero__steps">
            {processSteps.map((s, i) => {
              const active = i === step;
              return (
                <li
                  key={s.id}
                  className={`pstep ${active ? "is-active" : ""}`}
                  onMouseEnter={() => setStep(i)}
                >
                  {active && (
                    <motion.span
                      layoutId="svc-step-pill"
                      className="pstep__pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="pstep__num">{s.id}</span>
                  <span className="pstep__title">{s.title}</span>
                </li>
              );
            })}
          </ol>
        </motion.div>

        {/* Bottom: core services */}
        <motion.div
          className="services-hero__cards"
          variants={cardsContainer}
          initial="hidden"
          animate="show"
        >
          {coreServices.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.id}
                className="services-hero__glass scard-svc"
                variants={cardVariants}
                initial="rest"
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
              >
                <div className="scard-svc__top">
                  <motion.span
                    className="scard-svc__icon"
                    variants={{ rest: { rotate: 0, scale: 1 } }}
                    whileHover={{ rotate: -8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <Icon size={24} strokeWidth={1.6} />
                  </motion.span>
                  <span className="scard-svc__num">0{s.id}</span>
                </div>
                <div>
                  <h3 className="scard-svc__title">{s.title}</h3>
                  <p className="scard-svc__desc">{s.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}