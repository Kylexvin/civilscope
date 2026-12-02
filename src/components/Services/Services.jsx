import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { servicesContent, services } from "./servicesData";
import { EASE, fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./Services.css";

export default function Services() {
  const [activeId, setActiveId] = useState(services[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState(null);
  const preloaded = useRef(false);

  // Preload all service images once — kills the background fetch flash
  useEffect(() => {
    if (preloaded.current) return;
    preloaded.current = true;
    services.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  const displayId = hoveredId ?? activeId;
  const displayService = services.find((s) => s.id === displayId);

  return (
    <section className="services">
      <div className="services__frame">
        {/* Header */}
        <motion.header
          className="services__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="services__eyebrow" variants={fadeUp}>
            {servicesContent.eyebrow}
          </motion.p>

          <motion.h2
            className="services__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {servicesContent.title.map((line, li) => (
              <span className="services__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="services__word-mask" key={wi}>
                    <motion.span
                      className={`services__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.p className="services__text" variants={fadeUp}>
            {servicesContent.text}
          </motion.p>
        </motion.header>

        {/* Body */}
        <div className="services__body">
          {/* Left — list */}
          <motion.ul
            className="services__list"
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            onMouseLeave={() => setHoveredId(null)}
          >
            {services.map((s, i) => {
              const isActive = displayId === s.id;
              return (
                <motion.li
                  key={s.id}
                  className={`services__item ${isActive ? "is-active" : ""}`}
                  variants={fadeUp}
                  onMouseEnter={() => setHoveredId(s.id)}
                  onClick={() => setActiveId(s.id)}
                >
                  <Link to={s.href} className="services__item-link">
                    <span className="services__index">{s.index}</span>

                    <span className="services__item-main">
                      <span className="services__item-title">{s.title}</span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            className="services__item-blurb"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                          >
                            {s.blurb}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                    <motion.span
                      className="services__arrow"
                      animate={{
                        backgroundColor: isActive ? "var(--ink)" : "transparent",
                        color: isActive ? "#fff" : "var(--ink)",
                        rotate: isActive ? 45 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    >
                      <ArrowUpRight size={20} strokeWidth={1.8} />
                    </motion.span>
                  </Link>
                  {i < services.length - 1 && <span className="services__rule" />}
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Right — preview image */}
          <div className="services__preview" aria-hidden="true">
            <AnimatePresence initial={false} mode="sync">
              {displayService && (
                <motion.div
                  key={displayService.id}
                  className="services__preview-inner"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <div
                    className="services__preview-media"
                    style={{ backgroundImage: `url(${displayService.image})` }}
                  />
                  <div className="services__preview-veil" />
                  <div className="services__preview-meta">
                    <span className="services__preview-index">
                      {displayService.index}
                    </span>
                    <span className="services__preview-title">
                      {displayService.title}
                    </span>
                    <span className="services__preview-tags">
                      {displayService.tags.map((t) => (
                        <span key={t} className="services__tag">
                          {t}
                        </span>
                      ))}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer link */}
        <motion.div
          className="services__footer"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <Link to={servicesContent.footerHref} className="services__footer-link">
            <span>{servicesContent.footerLabel}</span>
            <motion.span
              className="services__footer-icon"
              whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <ArrowUpRight size={20} strokeWidth={1.8} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}