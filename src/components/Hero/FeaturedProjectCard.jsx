import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects } from "./heroData";
import { cardVariants, EASE } from "./variants";

const INTERVAL = 6000;
const pad = (n) => String(n).padStart(2, "0");

export default function FeaturedProjectCard() {
  const [index, setIndex] = useState(0);
  const total = featuredProjects.length;
  const p = featuredProjects[index];

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => clearTimeout(id);
  }, [index, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <motion.article
      className="glass fcard"
      variants={cardVariants}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <div className="fcard__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={p.id}
            className="fcard__img"
            style={{ backgroundImage: `url(${p.image})` }}
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
        </AnimatePresence>
        <span className="fcard__tag">Featured Project</span>
      </div>

      <div className="fcard__body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="fcard__top">
              <h3 className="fcard__title">{p.title}</h3>
              <span className="fcard__count">
                {pad(index + 1)} / {pad(total)}
              </span>
            </div>
            <p className="fcard__desc">{p.desc}</p>
          </motion.div>
        </AnimatePresence>

        <div>
          <div className="fcard__footer">
            <span className="fcard__meta">
              {p.category} · {p.location}
            </span>
            <div className="fcard__controls">
              <motion.button
                className="fcard__btn"
                onClick={prev}
                aria-label="Previous project"
                whileTap={{ scale: 0.88 }}
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                className="fcard__btn"
                onClick={next}
                aria-label="Next project"
                whileTap={{ scale: 0.88 }}
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
          <div className="fcard__progress">
            <motion.span
              key={index}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}