import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HardHat,
  Droplets,
  ClipboardCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  Send,
  Loader2,
} from "lucide-react";
import { fadeUp, wordReveal, scrollContainer } from "../../lib/variants";
import "./QuoteForm.css";

const EASE = [0.22, 1, 0.36, 1];
const COMPANY_EMAIL = "civilscopeng@gmail.com";

const SERVICES = [
  {
    key: "Construction & Road Works",
    icon: HardHat,
    desc: "Buildings, road development, rehabilitation and maintenance.",
  },
  {
    key: "Water Works",
    icon: Droplets,
    desc: "Boreholes, supply systems, pipelines and storage.",
  },
  {
    key: "Consultancy Services",
    icon: ClipboardCheck,
    desc: "EIA and audits, design, planning and site supervision.",
  },
];

const BUDGETS = ["Under KES 1M", "KES 1M – 5M", "KES 5M – 20M", "KES 20M+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "Within 3 months", "3 – 6 months", "Still planning"];
const STEPS = ["Service", "Details", "Contact"];

const INITIAL = {
  service: "",
  location: "",
  budget: "",
  timeline: "",
  description: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(step, v) {
  const e = {};
  if (step === 0 && !v.service) e.service = "Please choose a service";
  if (step === 1) {
    if (!v.location.trim()) e.location = "Please tell us where the project is";
    if (!v.description.trim()) e.description = "Please describe your project briefly";
  }
  if (step === 2) {
    if (!v.firstName.trim()) e.firstName = "Please enter your first name";
    if (!v.lastName.trim()) e.lastName = "Please enter your last name";
    if (!v.email.trim()) e.email = "Please enter your email";
    else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email doesn't look right";
  }
  return e;
}

// Default sender opens the user's mail app. Pass an `onSubmit` prop to use your API instead.
function sendViaMailto(v) {
  const subject = encodeURIComponent(`Quote request — ${v.service}`);
  const body = encodeURIComponent(
    [
      `Service: ${v.service}`,
      `Location: ${v.location}`,
      `Budget: ${v.budget || "-"}`,
      `Timeline: ${v.timeline || "-"}`,
      ``,
      `Project description:`,
      v.description,
      ``,
      `Name: ${v.firstName} ${v.lastName}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone || "-"}`,
    ].join("\n")
  );
  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
}

function Field({ label, name, required, error, full, children }) {
  return (
    <div className={`qform__field ${full ? "is-full" : ""} ${error ? "has-error" : ""}`}>
      <label htmlFor={name} className="qform__label">
        {label}
        {required && <span className="qform__req"> *</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            className="qform__error"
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

function ChipGroup({ name, options, value, onChange }) {
  return (
    <div className="qform__chips">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            type="button"
            key={o}
            className={`qchip ${on ? "is-active" : ""}`}
            onClick={() => onChange(on ? "" : o)}
          >
            {on && (
              <motion.span
                layoutId={`qchip-${name}`}
                className="qchip__pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="qchip__label">{o}</span>
          </button>
        );
      })}
    </div>
  );
}

const stepVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 50 : -50 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -50 : 50, transition: { duration: 0.25 } }),
};

export default function QuoteForm({ onSubmit }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleChange = (e) => set(e.target.name, e.target.value);

  const next = () => {
    const found = validate(step, values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setDir(1);
    setStep((s) => s + 1);
  };

  const back = () => {
    setErrors({});
    setDir(-1);
    setStep((s) => s - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();

    const found = validate(2, values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      if (onSubmit) await onSubmit(values);
      else sendViaMailto(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setStep(0);
    setDir(1);
    setStatus("idle");
  };

  const summary = [
    { label: "Service", value: values.service },
    { label: "Location", value: values.location },
    { label: "Budget", value: values.budget },
    { label: "Timeline", value: values.timeline },
  ];

  return (
    <section className="qform" id="quote-form">
      <div className="qform__frame">
        <motion.div
          className="qform__intro"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        >
          <motion.p className="qform__eyebrow" variants={fadeUp}>
            Request a Quote
          </motion.p>

          <motion.h2
            className="qform__title"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { words: ["Tell", "Us", "About"] },
              { words: ["Your", "Project."], accent: true },
            ].map((line, li) => (
              <span className="qform__line" key={li}>
                {line.words.map((w, wi) => (
                  <span className="qform__word-mask" key={wi}>
                    <motion.span
                      className={`qform__word ${line.accent ? "is-accent" : ""}`}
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
            className="qform__rule"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
            }}
          />

          <motion.p className="qform__lead" variants={fadeUp}>
            Three quick steps. Our team will review your details and get back to you within 24
            hours.
          </motion.p>

          <motion.ul className="qform__summary" variants={fadeUp}>
            {summary.map((s) => (
              <li key={s.label} className={s.value ? "is-filled" : ""}>
                <span className="qform__summary-label">{s.label}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={s.value || "empty"}
                    className="qform__summary-value"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    {s.value || "—"}
                  </motion.span>
                </AnimatePresence>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="qform__card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                className="qform__sent"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <motion.span
                  className="qform__sent-icon"
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
                >
                  <Check size={34} strokeWidth={2.2} />
                </motion.span>
                <h3 className="qform__sent-title">Quote request ready</h3>
                <p className="qform__sent-text">
                  Thank you for choosing Civilscope. If your mail app opened, press send there and
                  our team will reply within 24 hours.
                </p>
                <button className="qform__again" onClick={reset}>
                  Start another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="qform__form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress */}
                <div className="qform__progress">
                  <div className="qform__steps">
                    {STEPS.map((s, i) => (
                      <div
                        key={s}
                        className={`qform__step ${i === step ? "is-current" : ""} ${
                          i < step ? "is-done" : ""
                        }`}
                      >
                        <span className="qform__step-dot">
                          {i < step ? <Check size={14} strokeWidth={2.6} /> : i + 1}
                        </span>
                        <span className="qform__step-label">{s}</span>
                      </div>
                    ))}
                  </div>
                  <div className="qform__bar">
                    <motion.span
                      className="qform__bar-fill"
                      animate={{ scaleX: (step + 1) / STEPS.length }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </div>
                </div>

                {/* Steps */}
                <div className="qform__stage">
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div
                      key={step}
                      custom={dir}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="qform__panel"
                    >
                      {step === 0 && (
                        <>
                          <h3 className="qform__panel-title">What do you need?</h3>
                          <div className="qform__services">
                            {SERVICES.map((s) => {
                              const Icon = s.icon;
                              const on = values.service === s.key;
                              return (
                                <motion.button
                                  type="button"
                                  key={s.key}
                                  className={`qservice ${on ? "is-active" : ""}`}
                                  onClick={() => set("service", s.key)}
                                  whileHover={{ y: -3 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  <span className="qservice__icon">
                                    <Icon size={22} strokeWidth={1.7} />
                                  </span>
                                  <span className="qservice__text">
                                    <strong>{s.key}</strong>
                                    <span>{s.desc}</span>
                                  </span>
                                  <span className="qservice__check">
                                    <AnimatePresence>
                                      {on && (
                                        <motion.span
                                          initial={{ scale: 0 }}
                                          animate={{ scale: 1 }}
                                          exit={{ scale: 0 }}
                                          transition={{
                                            type: "spring",
                                            stiffness: 360,
                                            damping: 18,
                                          }}
                                          style={{ display: "grid" }}
                                        >
                                          <Check size={16} strokeWidth={2.6} />
                                        </motion.span>
                                      )}
                                    </AnimatePresence>
                                  </span>
                                </motion.button>
                              );
                            })}
                          </div>
                          <AnimatePresence>
                            {errors.service && (
                              <motion.span
                                className="qform__error"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                              >
                                {errors.service}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <h3 className="qform__panel-title">Project details</h3>
                          <div className="qform__grid">
                            <Field
                              label="Project Location"
                              name="location"
                              required
                              error={errors.location}
                              full
                            >
                              <input
                                id="location"
                                name="location"
                                type="text"
                                placeholder="e.g. Kisumu, Milimani"
                                value={values.location}
                                onChange={handleChange}
                              />
                            </Field>

                            <Field label="Estimated Budget" name="budget" full>
                              <ChipGroup
                                name="budget"
                                options={BUDGETS}
                                value={values.budget}
                                onChange={(v) => set("budget", v)}
                              />
                            </Field>

                            <Field label="Preferred Timeline" name="timeline" full>
                              <ChipGroup
                                name="timeline"
                                options={TIMELINES}
                                value={values.timeline}
                                onChange={(v) => set("timeline", v)}
                              />
                            </Field>

                            <Field
                              label="Project Description"
                              name="description"
                              required
                              error={errors.description}
                              full
                            >
                              <textarea
                                id="description"
                                name="description"
                                rows={4}
                                placeholder="Scope, size, existing drawings or surveys…"
                                value={values.description}
                                onChange={handleChange}
                              />
                            </Field>
                          </div>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <h3 className="qform__panel-title">Your contact details</h3>
                          <div className="qform__grid">
                            <Field
                              label="First Name"
                              name="firstName"
                              required
                              error={errors.firstName}
                            >
                              <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                autoComplete="given-name"
                                value={values.firstName}
                                onChange={handleChange}
                              />
                            </Field>

                            <Field
                              label="Last Name"
                              name="lastName"
                              required
                              error={errors.lastName}
                            >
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
                          </div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="qform__footer">
                  {status === "failed" && (
                    <p className="qform__fail">
                      Something went wrong. Please try again or email {COMPANY_EMAIL}.
                    </p>
                  )}

                  {step > 0 && (
                    <motion.button
                      type="button"
                      className="qform__back"
                      onClick={back}
                      whileTap={{ scale: 0.96 }}
                    >
                      <ArrowLeft size={18} />
                      <span>Back</span>
                    </motion.button>
                  )}

                  <motion.button
                    type="submit"
                    className="qform__next"
                    disabled={status === "sending"}
                    initial="rest"
                    whileHover="hover"
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>
                      {step < STEPS.length - 1
                        ? "Continue"
                        : status === "sending"
                        ? "Sending…"
                        : "Submit Request"}
                    </span>
                    {status === "sending" ? (
                      <Loader2 size={20} className="qform__spin" />
                    ) : (
                      <motion.span
                        style={{ display: "grid" }}
                        variants={{ rest: { x: 0 }, hover: { x: 4 } }}
                      >
                        {step < STEPS.length - 1 ? <ArrowRight size={20} /> : <Send size={19} />}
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