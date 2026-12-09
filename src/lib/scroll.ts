import Lenis from "lenis";

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  let id = 0;
  const raf = (t: number) => {
    lenis?.raf(t);
    id = requestAnimationFrame(raf);
  };
  id = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(id);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to an element id (or the top), smoothly when allowed. */
export function scrollToId(id: string, immediate = false) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  // Sections carry scroll-margin-top (scroll-mt-*) to clear the fixed header.
  if (lenis) {
    lenis.resize(); // the page may have just changed height (route change)
    lenis.scrollTo(el ?? 0, { immediate, force: true });
  } else if (el) el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  else window.scrollTo({ top: 0 });
  if (el && !immediate) {
    // Move keyboard focus to the section for screen-reader and keyboard users
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  return true;
}
