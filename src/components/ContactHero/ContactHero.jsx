import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import { contactHeroContent, contactInfo } from "./contactHeroData";
import "./ContactHero.css";

const EASE = [0.22, 1, 0.36, 1];

const cardsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

// Office hours (Nairobi / EAT): Mon–Fri 8–5, Sat 9–1
function isOfficeOpen() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Nairobi" }));
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const weekday = day >= 1 && day <= 5 && mins >= 480 && mins < 1020;
  const saturday = day === 6 && mins >= 540 && mins < 780;
  return weekday || saturday;
}

function renderLine(line, type) {
  if (type === "tel") return <a href={`tel:${line.replace(/\s/g, "")}`}>{line}</a>;
  if (type === "mail") return <a href={`mailto:${line}`}>{line}</a>;
  return line;
}

export default function ContactHero() {
  const ref = useRef(null);
  const [open, setOpen] = useState(isOfficeOpen());

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    const id = setInterval(() => setOpen(isOfficeOpen()), 60000);
    return () => clearInterval(id);
  }, []);

  const { eyebrow, title, text, bg } = contactHeroContent;

  return (
    <section className="contact-hero" ref={ref}>
      <div className="contact-hero__frame">
        <motion.div
          className="contact-hero__media"
          style={{ y: mediaY, backgroundImage: `url(${bg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="contact-hero__veil" />

        <motion.div
          className="contact-hero__content"
          variants={scrollContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="contact-hero__eyebrow" variants={fadeUp}>
            {eyebrow}
          </motion.p>

          <motion.h1
            className="contact-hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {title.map((line, li) => (
              <span className="contact-hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="contact-hero__word-mask" key={wi}>
                    <motion.span
                      className={`contact-hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p className="contact-hero__text" variants={fadeUp}>
            {text}
          </motion.p>
        </motion.div>

        {/* Top-right: response time + live office status */}
        <motion.div
          className="contact-hero__status"
          initial={{ opacity: 0, y: -30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1 }}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          <span className="contact-hero__status-label">Response Time</span>
          <h3 className="contact-hero__status-title">Within 24 hours</h3>
          <div className={`contact-hero__pill ${open ? "is-open" : ""}`}>
            <span className="contact-hero__dot">
              {open && (
                <motion.span
                  className="contact-hero__dot-ring"
                  animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </span>
            <span>{open ? "Office open now" : "Office closed"} · EAT</span>
          </div>
        </motion.div>

        {/* Bottom: contact info */}
        <motion.div
          className="contact-hero__cards"
          variants={cardsContainer}
          initial="hidden"
          animate="show"
        >
          {contactInfo.map((c) => {
            const Icon = c.icon;
            return (
              <motion.article
                key={c.id}
                className="contact-hero__glass ccard-info"
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
              >
                <motion.span
                  className="ccard-info__icon"
                  whileHover={{ rotate: -8, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14 }}
                >
                  <Icon size={22} strokeWidth={1.7} />
                </motion.span>
                <div>
                  <h3 className="ccard-info__label">{c.label}</h3>
                  {c.lines.map((l) => (
                    <p className="ccard-info__line" key={l}>
                      {renderLine(l, c.type)}
                    </p>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}