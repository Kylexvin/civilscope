import { motion } from "framer-motion";
import CountUp from "./CountUp";
import { stats } from "./heroData";
import { cardVariants } from "./variants";

export default function StatsCard() {
  return (
    <motion.div
      className="glass scard"
      variants={cardVariants}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div className="scard__item" key={s.id}>
            <motion.span
              className="scard__icon"
              whileHover={{ rotate: -8, scale: 1.12 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            >
              <Icon size={28} strokeWidth={1.5} />
            </motion.span>
            <strong className="scard__value">
              <CountUp to={s.value} suffix={s.suffix} />
            </strong>
            <span className="scard__label">{s.label}</span>
          </div>
        );
      })}
    </motion.div>
  );
}