import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { BRAND } from "../../data/site";

const links = [
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Work", href: "#work" },
  { label: "Visit", href: "#visit" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/75 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
      data-testid="site-nav"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2" data-testid="nav-logo">
          <span className="font-display text-2xl md:text-3xl leading-none">
            <span className="text-[var(--av-primary)]">AUTO</span>{" "}
            <span className="text-white">VENUS</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="text-sm tracking-wide text-white/70 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${BRAND.phoneIntl}`}
            data-testid="nav-call-button"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--av-primary)] text-black px-5 py-2.5 text-sm font-bold hover:bg-white transition-colors duration-200"
          >
            <Phone size={15} />
            Book a Session
          </a>
        </nav>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-white"
          data-testid="nav-menu-open"
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505] md:hidden flex flex-col"
            data-testid="mobile-menu"
          >
            <div className="h-[72px] px-6 flex items-center justify-between border-b border-white/10">
              <span className="font-display text-2xl">
                <span className="text-[var(--av-primary)]">AUTO</span> VENUS
              </span>
              <button
                onClick={() => setOpen(false)}
                data-testid="nav-menu-close"
                aria-label="Close menu"
              >
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-col p-6 gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display text-4xl py-3 border-b border-white/10"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href={`tel:${BRAND.phoneIntl}`}
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--av-primary)] text-black px-5 py-4 font-bold"
              >
                <Phone size={17} /> Call {BRAND.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
