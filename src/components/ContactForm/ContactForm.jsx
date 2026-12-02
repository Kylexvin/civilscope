import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, ChevronDown, Loader2 } from "lucide-react";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./ContactForm.css";

const EASE = [0.22, 1, 0.36, 1];
const COMPANY_EMAIL = "civilscopeng@gmail.com";

const SERVICES = [
  "Structural Engineering",
  "Civil & Infrastructure",
  "Project Management",
  "Environmental Engineering",
  "Geotechnical Engineering",
  "General Enquiry",
];

const INITIAL = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name";
  if (!v.email.trim()) e.email = "Please enter your email";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email doesn't look right";
  if (!v.message.trim()) e.message = "Please tell us a little about your project";
  return e;
}

// Default sender: opens the user's mail app. Pass an `onSubmit` prop to use your API instead.
function sendViaMailto(v) {
  const subject = encodeURIComponent(
    `Website enquiry${v.service ? ` — ${v.service}` : ""}`
  );
  const body = encodeURIComponent(
    `Name: ${v.firstName} ${v.lastName}\nEmail: ${v.email}\nPhone: ${v.phone || "-"}\nService: ${
      v.service || "-"
    }\n\n${v.message}`
  );
  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
}

function Field({ label, name, required, error, full, children }) {
  return (
    <div className={`cform__field ${full ? "is-full" : ""} ${error ? "has-error" : ""}`}>
      <label htmlFor={name} className="cform__label">
        {label}
        {required && <span className="cform__req"> *</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            className="cform__error"
            initial={{ opacity: 0, y: -6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      if (onSubmit) await onSubmit(values);
      else sendViaMailto(values);
      setStatus("sent");
      setValues(INITIAL);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="cform" id="contact-form">
      <div className="cform__frame">
        <motion.div
          className="cform__intro"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        >
          <motion.p className="cform__eyebrow" variants={fadeUp}>
            Get In Touch
          </motion.p>

          <motion.h2
            className="cform__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { words: ["Send", "Us", "a"] },
              { words: ["Message."], accent: true },
            ].map((line, li) => (
              <span className="cform__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="cform__word-mask" key={wi}>
                    <motion.span
                      className={`cform__word ${line.accent ? "is-accent" : ""}`}
                      variants={wordReveal}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.span
            className="cform__rule"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
            }}
          />

          <motion.p className="cform__lead" variants={fadeUp}>
            Fill in the form and our team will get back to you within 24 hours.
          </motion.p>
        </motion.div>

        <motion.div
          className="cform__card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                className="cform__sent"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <motion.span
                  className="cform__sent-icon"
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
                >
                  <Check size={34} strokeWidth={2.2} />
                </motion.span>
                <h3 className="cform__sent-title">Message ready to send</h3>
                <p className="cform__sent-text">
                  Thank you for reaching out. If your mail app opened, press send there and our
                  team will reply within 24 hours.
                </p>
                <button className="cform__again" onClick={() => setStatus("idle")}>
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="cform__form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Field label="First Name" name="firstName" required error={errors.firstName}>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={values.firstName}
                    onChange={handleChange}
                  />
                </Field>

                <Field label="Last Name" name="lastName" required error={errors.lastName}>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={values.lastName}
                    onChange={handleChange}
                  />
                </Field>

                <Field label="Email Address" name="email" required error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                  />
                </Field>

                <Field label="Phone Number" name="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange}
                  />
                </Field>

                <Field label="Service of Interest" name="service" full>
                  <div className="cform__select">
                    <select
                      id="service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={18} />
                  </div>
                </Field>

                <Field label="Message" name="message" required error={errors.message} full>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                  />
                </Field>

                <div className="cform__footer is-full">
                  {status === "failed" && (
                    <p className="cform__fail">
                      Something went wrong. Please try again or email {COMPANY_EMAIL}.
                    </p>
                  )}
                  <motion.button
                    type="submit"
                    className="cform__submit"
                    disabled={status === "sending"}
                    initial="rest"
                    whileHover="hover"
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>{status === "sending" ? "Sending…" : "Send Message"}</span>
                    {status === "sending" ? (
                      <Loader2 size={20} className="cform__spin" />
                    ) : (
                      <motion.span
                        style={{ display: "grid" }}
                        variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }}
                      >
                        <Send size={19} />
                      </motion.span>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}