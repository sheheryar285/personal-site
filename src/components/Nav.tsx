import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { profile } from "../data/profile";

const items = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "github", label: "GitHub" },
];

export default function Nav() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view
  useEffect(() => {
    if (!onHome) return setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...items.map((i) => i.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink via-ink/85 to-transparent transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`} />
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-px origin-left bg-apricot" aria-hidden />
      <nav aria-label="Main" className={`wrap relative flex items-center justify-between transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
        <Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
            <rect width="32" height="32" rx="9" fill="#161c28" stroke="#2f3949" />
            <path d="M6 23 12.5 12l3.5 6 4-8.5L26 23Z" fill="#e8a25e" className="origin-bottom transition-transform duration-500 group-hover:scale-y-110" />
          </svg>
          <span className="font-serif text-2xl tracking-tight">Sheher Yar</span>
        </Link>

        <div className={`isolate hidden items-center gap-1 rounded-full p-1 md:flex ${scrolled ? "glass" : "border border-transparent"}`}>
          {items.map((i) => (
            <Link
              key={i.id}
              to={`/#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className="relative rounded-full px-4 py-2 text-sm text-mist transition-colors hover:text-fog aria-[current=true]:text-fog"
            >
              {active === i.id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink-3" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              {i.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/#contact" className="btn btn-primary hidden h-10 text-sm sm:inline-flex">
            Let's talk
          </Link>
          <button
            type="button"
            className="glass grid size-10 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d={open ? "M5 5l10 10M15 5 5 15" : "M3 7h14M3 13h14"} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-4 rounded-3xl p-3 md:hidden"
          >
            <ul>
              {[...items, { id: "contact", label: "Contact" }].map((i, n) => (
                <li key={i.id}>
                  <Link to={`/#${i.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between rounded-2xl px-4 py-3 font-serif text-3xl hover:bg-ink-3">
                    {i.label}
                    <span className="font-mono text-xs text-dim">0{n + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
