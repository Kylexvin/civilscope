import { motion } from "framer-motion";
import { HardHat, Droplets, ClipboardCheck } from "lucide-react";
import { fadeUp, scrollContainer } from "../../lib/variants";
import "./ServiceDetails.css";

const EASE = [0.22, 1, 0.36, 1];

const services = [
  {
    id: "01",
    icon: HardHat,
    title: "Construction & Road Works",
    text: "We deliver high-quality construction and road infrastructure solutions tailored to meet modern engineering standards. Our services include building construction, road development, rehabilitation, and maintenance works. With a focus on durability, safety, and efficiency, we ensure every project is executed with precision, using the right materials, technology, and skilled personnel.",
  },
  {
    id: "02",
    icon: Droplets,
    title: "Water Works",
    text: "We provide comprehensive water solutions designed to improve access, distribution, and sustainability. Our services include borehole drilling, water supply system installation, pipeline construction, storage solutions, and rehabilitation of existing systems. We are committed to delivering reliable and efficient water infrastructure that meets community and institutional needs.",
  },
  {
    id: "03",
    icon: ClipboardCheck,
    title: "Consultancy Services",
    text: "Our consultancy services offer expert guidance across all project phases, from concept to completion. We specialize in Environmental Impact Assessments (EIA) and Environmental Audits (EA), ensuring compliance with regulatory standards. Additionally, we provide architectural and structural designs, project planning, and site supervision to guarantee quality, safety, and successful project delivery.",
  },
];

export default function ServiceDetails() {
  return (
    <section className="sd">
      <div className="sd__frame">
        <motion.header
          className="sd__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="sd__eyebrow" variants={fadeUp}>
            Our Core Services
          </motion.p>
          <motion.h2
            className="sd__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            <span className="sd__line">
              <span className="sd__word-mask">
                <motion.span className="sd__word" variants={fadeUp}>
                  Expertise
                </motion.span>
              </span>{" "}
              <span className="sd__word-mask">
                <motion.span className="sd__word" variants={fadeUp}>
                  across
                </motion.span>
              </span>{" "}
              <span className="sd__word-mask">
                <motion.span className="sd__word is-accent" variants={fadeUp}>
                  sectors.
                </motion.span>
              </span>
            </span>
          </motion.h2>
        </motion.header>

        <div className="sd__list">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.id}
                className={`sd__item ${i % 2 === 1 ? "sd__item--flip" : ""}`}
                variants={scrollContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
              >
                <motion.div className="sd__item-media" variants={fadeUp}>
                  <span className="sd__item-num">{s.id}</span>
                  <span className="sd__item-icon">
                    <Icon size={32} strokeWidth={1.4} />
                  </span>
                </motion.div>

                <motion.div className="sd__item-body" variants={fadeUp}>
                  <h3 className="sd__item-title">{s.title}</h3>
                  <p className="sd__item-text">{s.text}</p>
                  <motion.span
                    className="sd__item-line"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
                  />
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}