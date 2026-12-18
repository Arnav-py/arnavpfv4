import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "../data/index.js";
import { initScrollAnimations } from "../animations/scroll.js";

export default function SiteLayout({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "instant" });
  }, [location.pathname]);

  useEffect(() => {
    if (!pageRef.current) return;
    return initScrollAnimations(pageRef.current);
  }, [location.pathname]);

  const links = siteConfig.navigation;
  return (
    <div className="site-shell">
      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-container">
          <Link to="/" className="brand" aria-label="Arnav home">
            <span className="brand-symbol">A<span>.</span></span>
            <span className="brand-copy">ARNAV<small>INDEPENDENT BUILDER</small></span>
          </Link>
          <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === "/"} className={({ isActive }) => isActive ? "active" : ""}>{link.label}</NavLink>)}
            <Link to="/contact" className="nav-cta">Let's talk <ArrowUpRight size={15} /></Link>
          </nav>
        </div>
      </header>
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} ref={pageRef} className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.32, ease: [0.22, 0.72, 0.22, 1] }}>
          {children}
        </motion.main>
      </AnimatePresence>
      <footer className="site-footer">
        <div className="footer-main">
          <Link to="/" className="footer-brand">A<span>.</span></Link>
          <p>Thoughtfully building what comes next.</p>
          <div className="footer-links">
            {Object.entries(siteConfig.links).filter(([, url]) => url).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={13} /></a>)}
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>Email<ArrowUpRight size={13} /></a>}
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Arnav</span><span>BUILT WITH INTENT · {siteConfig.studio}</span><Link to="/contact">Start a conversation ↗</Link></div>
      </footer>
    </div>
  );
}