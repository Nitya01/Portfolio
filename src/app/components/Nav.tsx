import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";

const UBE = "#9b7fc7";
const UBE_LIGHT = "#c4a8e8";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Publications", href: "#publications" },
  { label: "Contact", href: "#contact" },
];

function NavLink({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="relative group"
      style={{
        color: "#9c8878",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.875rem",
        letterSpacing: "0.02em",
        textDecoration: "none",
        transition: "color 0.2s",
        paddingBottom: "2px",
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f0eae2")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#9c8878")}
    >
      {label}
      <span
        className="absolute bottom-0 left-0 h-px"
        style={{
          width: "0%",
          background: UBE,
          transition: "width 0.25s ease",
        }}
        ref={(el) => {
          if (!el) return;
          const parent = el.parentElement;
          if (!parent) return;
          parent.addEventListener("mouseenter", () => {
            el.style.width = "100%";
          });
          parent.addEventListener("mouseleave", () => {
            el.style.width = "0%";
          });
        }}
      />
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-40"
        style={{
          background: scrolled
            ? "rgba(12,9,8,0.93)"
            : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(155,127,199,0.12)" : "1px solid transparent",
          transition: "background 0.3s, backdrop-filter 0.3s, border-color 0.3s",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ maxWidth: "72rem", margin: "0 auto", padding: "1.1rem 2rem" }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.25rem",
              fontWeight: 700,
              color: UBE_LIGHT,
              textDecoration: "none",
              letterSpacing: "0.04em",
            }}
          >
            AK
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.href} label={link.label} href={link.href} />
            ))}
          </div>

          {/* Resume button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "#0c0908",
                background: UBE,
                padding: "0.5rem 1.15rem",
                borderRadius: "4px",
                textDecoration: "none",
                transition: "background 0.2s, transform 0.15s",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = UBE_LIGHT;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = UBE;
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <Download size={13} />
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: UBE, background: "none", border: "none", cursor: "pointer" }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-8 md:hidden"
            style={{ background: "rgba(12,9,8,0.97)" }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                label={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
              />
            ))}
            <a
              href="/resume.pdf"
              download
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 mt-4"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "#0c0908",
                background: UBE,
                padding: "0.6rem 1.4rem",
                borderRadius: "4px",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              <Download size={13} />
              Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
