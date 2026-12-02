import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cta } from "./heroData";
import { EASE } from "./variants";

export default function CtaCard() {
  return (
    <motion.div
      className="ccard hero__cta"
      initial={{ opacity: 0, y: -30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 1 }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <Link to={cta.to} className="ccard__link">
        <div className="ccard__top">
          <span className="ccard__avatar" style={{ backgroundImage: `url(${cta.image})` }} />
          <span className="ccard__arrow">
            <ArrowUpRight size={22} />
          </span>
        </div>
        <div>
          <h3 className="ccard__title">{cta.title}</h3>
          <p className="ccard__sub">{cta.sub}</p>
        </div>
      </Link>
    </motion.div>
  );
}