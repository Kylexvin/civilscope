import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../../assets/logo/logo.png";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <motion.header
      className="nav-wrap"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
    >
      <nav className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <Link to="/" className="nav__brand" aria-label="Civilscope Engineering Company">
          <motion.span
            className="nav__logo"
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
          >
            <img src={logo} alt="Civilscope Engineering logo" className="nav__logo-img" />
          </motion.span>
          <span className="nav__brand-text">
            <span className="nav__brand-name">Civilscope</span>
            <span className="nav__brand-sub">Engineering Co.</span>
          </span>
        </Link>

        <ul className="nav__links" onMouseLeave={() => setHovered(null)}>
          {NAV_LINKS.map((l) => {
            const active = isActive(l.to);
            return (
              <li key={l.to} onMouseEnter={() => setHovered(l.to)}>
                <Link to={l.to} className={`nav__link ${active ? "is-active" : ""}`}>
                  {hovered === l.to && !active && (
                    <motion.span
                      layoutId="nav-hover"
                      className="nav__hover"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav__pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav__label">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="nav__actions">
          <motion.button
            className="nav__icon-btn"
            aria-label="Search"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <Search size={20} strokeWidth={1.8} />
          </motion.button>

          <motion.div
            className="nav__cta-wrap"
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
          >
            <Link to="/quote" className="nav__cta">
              <span>Get a Quote</span>
              <motion.span
                className="nav__cta-icon"
                variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <motion.span
                  style={{ display: "grid" }}
                  variants={{ rest: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }}
                >
                  <ArrowUpRight size={20} />
                </motion.span>
              </motion.span>
            </Link>
          </motion.div>

          <button
            className="nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="nav__mobile"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.4, ease: EASE }}
                >
                  <Link
                    to={l.to}
                    className={`nav__mobile-link ${isActive(l.to) ? "is-active" : ""}`}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/quote" className="nav__mobile-cta">
                Get a Quote
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}