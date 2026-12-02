import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { footerData } from "./footerData";
import { fadeUp, scrollContainer } from "../../lib/variants";
import "./Footer.css";

/* ---------- Brand SVG icons (lucide v1 removed these) ---------- */
const FacebookIcon = ({ size = 18, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={size}
    height={size}
    aria-hidden="true"
    {...props}
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={size}
    height={size}
    aria-hidden="true"
    {...props}
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsAppIcon = ({ size = 18, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={size}
    height={size}
    aria-hidden="true"
    {...props}
  >
    <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.5 0 .18 5.32.18 11.87c0 2.09.55 4.13 1.6 5.93L0 24l6.36-1.67a11.85 11.85 0 0 0 5.69 1.45h.01c6.55 0 11.87-5.32 11.87-11.87 0-3.17-1.23-6.15-3.41-8.43ZM12.06 21.8h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.68-.24-.38a9.83 9.83 0 0 1-1.51-5.28c0-5.44 4.43-9.87 9.89-9.87 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.43 9.88-9.88 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.9-2.19-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.5.07-.77.37s-1 .98-1 2.39c0 1.41 1.02 2.77 1.17 2.97.15.2 2.02 3.08 4.88 4.32.68.29 1.21.47 1.63.6.68.22 1.31.19 1.8.11.55-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__frame">
        <motion.div
          className="footer__grid"
          variants={scrollContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Brand */}
          <motion.div className="footer__brand" variants={fadeUp}>
            <Link to="/" className="footer__brand-mark">
              <span className="footer__brand-name">{footerData.brand.name}</span>
              <span className="footer__brand-sub">{footerData.brand.sub}</span>
            </Link>
            <p className="footer__tagline">{footerData.brand.tagline}</p>

            <ul className="footer__socials">
              {footerData.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.id];
                return (
                  <li key={s.id}>
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="footer__social"
                      whileHover={{
                        scale: 1.08,
                        backgroundColor: "var(--accent)",
                        color: "#fff",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      }}
                    >
                      <Icon size={18} />
                    </motion.a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Link columns */}
          {footerData.columns.map((col) => (
            <motion.nav
              key={col.title}
              className="footer__col"
              variants={fadeUp}
              aria-label={col.title}
            >
              <h3 className="footer__col-title">{col.title}</h3>
              <ul className="footer__col-list">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="footer__link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}

          {/* Contact */}
          <motion.div className="footer__col" variants={fadeUp}>
            <h3 className="footer__col-title">{footerData.contact.title}</h3>
            <ul className="footer__col-list">
              {footerData.contact.items.map((item, i) => (
                <li key={i}>
                  {item.href ? (
                    <a href={item.href} className="footer__link">
                      {item.label}
                    </a>
                  ) : (
                    <span className="footer__link footer__link--static">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom strip */}
        <div className="footer__bottom">
          <span className="footer__copyright">
            {footerData.copyright.replace(/©\s*\d{4}/, `© ${year}`)}
          </span>

          <Link to="/quote" className="footer__cta">
            <span>Start a project</span>
            <motion.span
              className="footer__cta-icon"
              whileHover={{ scale: 1.08, backgroundColor: "var(--accent)" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <ArrowUpRight size={18} strokeWidth={1.8} />
            </motion.span>
          </Link>
        </div>

        {/* Giant signature wordmark */}
        <div className="footer__wordmark" aria-hidden="true">
          Civilscope
        </div>
      </div>
    </footer>
  );
}