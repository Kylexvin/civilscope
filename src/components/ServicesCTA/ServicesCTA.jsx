import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { fadeUp, scrollContainer } from "../../lib/variants";
import "./ServicesCTA.css";

const bullets = [
  "Certified Engineers",
  "On-Time Delivery & Strict Compliance",
  "Detailed Cost Estimations & Project Timelines",
];

export default function ServicesCTA() {
  return (
    <section className="scta">
      <div className="scta__frame">
        <motion.div
          className="scta__content"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="scta__eyebrow" variants={fadeUp}>
            Ready to Start Your Project?
          </motion.p>

          <motion.h2 className="scta__title" variants={fadeUp}>
            Let&apos;s engineer something that lasts.
          </motion.h2>

          <motion.p className="scta__text" variants={fadeUp}>
            Contact us today for a comprehensive quote and expert consultation on
            your next engineering project. Our team handles complete
            infrastructure, planning, structural design, and feasibility works.
          </motion.p>

          <motion.ul className="scta__bullets" variants={fadeUp}>
            {bullets.map((b) => (
              <li key={b} className="scta__bullet">
                <span className="scta__bullet-icon">
                  <Check size={14} strokeWidth={2.4} />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp}>
            <Link to="/contact" className="scta__btn">
              <span>Reach Out</span>
              <motion.span
                className="scta__btn-icon"
                whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <ArrowUpRight size={20} strokeWidth={1.8} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="scta__aside"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <span className="scta__aside-label">What you get</span>
          <p className="scta__aside-text">
            A fully integrated team of structural, civil, water and environmental
            engineers working from first consultation to final handover.
          </p>
        </motion.div>
      </div>
    </section>
  );
}