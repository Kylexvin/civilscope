import { useRef } from "react";
//import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
//import { ArrowUpRight, Play } from "lucide-react";
import FeaturedProjectCard from "./FeaturedProjectCard";
import StatsCard from "./StatsCard";
import CtaCard from "./CtaCard";
import { heroContent } from "./heroData";
import { EASE, container, cardsContainer, fadeUp, wordReveal } from "./variants";
import "./Hero.css";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section className="hero" ref={ref}>
      <div className="hero__frame">
        <motion.div
          className="hero__media"
          style={{ y: mediaY, backgroundImage: `url(${heroContent.bg})` }}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="hero__veil" />

        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p className="hero__eyebrow" variants={fadeUp}>
            {heroContent.eyebrow}
          </motion.p>

          <motion.h1
            className="hero__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          >
            {heroContent.title.map((line, li) => (
              <span className="hero__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="hero__word-mask" key={wi}>
                    <motion.span
                      className={`hero__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p className="hero__text" variants={fadeUp}>
            {heroContent.text}
          </motion.p>

          {/* <motion.div className="hero__actions" variants={fadeUp}>
            <motion.div whileHover="hover" initial="rest" whileTap={{ scale: 0.97 }}>
              <Link to="/projects" className="hero__btn-primary">
                <span>Explore our projects</span>
                <motion.span
                  style={{ display: "grid" }}
                  variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }}
                >
                  <ArrowUpRight size={20} />
                </motion.span>
              </Link>
            </motion.div>

            <motion.button
              className="hero__showreel"
              whileHover="hover"
              initial="rest"
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="hero__play"
                variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
              >
                <Play size={20} fill="currentColor" />
              </motion.span>
              <span>Watch showreel</span>
            </motion.button>
          </motion.div> */}
        </motion.div>

        <CtaCard />

        <motion.div
          className="hero__cards"
          variants={cardsContainer}
          initial="hidden"
          animate="show"
        >
          <FeaturedProjectCard />
          <StatsCard />
        </motion.div>
      </div>
    </section>
  );
}