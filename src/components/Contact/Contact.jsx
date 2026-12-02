import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { contactContent, contactMethods } from "./contactData";
import { EASE, fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./Contact.css";

const ICONS = { email: Mail, phone: Phone, office: MapPin };

export default function Contact() {
  const [activeId, setActiveId] = useState("email");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="contact">
      <div className="contact__frame">
        {/* Header */}
        <motion.header
          className="contact__head"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p className="contact__eyebrow" variants={fadeUp}>
            {contactContent.eyebrow}
          </motion.p>

          <motion.h2
            className="contact__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {contactContent.title.map((line, li) => (
              <span className="contact__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="contact__word-mask" key={wi}>
                    <motion.span
                      className={`contact__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.p className="contact__text" variants={fadeUp}>
            {contactContent.text}
          </motion.p>
        </motion.header>

        {/* Body */}
        <div className="contact__body">
          {/* Left — contact methods */}
          <motion.ul
            className="contact__list"
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            onMouseLeave={() => setActiveId(null)}
          >
            {contactMethods.map((m, i) => {
              const Icon = ICONS[m.id];
              const isActive = activeId === m.id;
              return (
                <motion.li
                  key={m.id}
                  className={`contact__item ${isActive ? "is-active" : ""}`}
                  variants={fadeUp}
                  onMouseEnter={() => setActiveId(m.id)}
                >
                  <a href={m.href} className="contact__item-link" target={m.id === "office" ? "_blank" : undefined} rel="noreferrer">
                    <span className="contact__item-icon">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>

                    <span className="contact__item-main">
                      <span className="contact__item-label">{m.label}</span>
                      <span className="contact__item-value">{m.value}</span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            className="contact__item-note"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                          >
                            {m.note}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                    <motion.span
                      className="contact__item-arrow"
                      animate={{
                        backgroundColor: isActive ? "var(--ink)" : "transparent",
                        color: isActive ? "#fff" : "var(--ink)",
                        rotate: isActive ? 45 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    >
                      <ArrowUpRight size={18} strokeWidth={1.8} />
                    </motion.span>
                  </a>
                  {i < contactMethods.length - 1 && <span className="contact__rule" />}
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Right — dark form card */}
          <motion.div
            className="contact__form-wrap"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <form className="contact__form" onSubmit={handleSubmit}>
              <span className="contact__form-label">Send a message</span>

              <label className="contact__field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </label>

              <label className="contact__field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </label>

              <label className="contact__field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project…"
                />
              </label>

              <motion.button
                type="submit"
                className="contact__submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <span>{submitted ? "Message sent ✓" : "Send message"}</span>
                <span className="contact__submit-icon">
                  <ArrowUpRight size={20} strokeWidth={1.8} />
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}