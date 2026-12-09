import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { MotionConfig } from "motion/react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { FilterProvider } from "./lib/filter";
import { scrollToId, startSmoothScroll } from "./lib/scroll";

const ProjectPage = lazy(() => import("./pages/ProjectPage"));

/** Scroll to the hash after any navigation, or to the top on a new page. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) {
      scrollToId("", true);
      return;
    }
    // The target may not be rendered yet (lazy pages): retry briefly
    let tries = 0;
    const t = setInterval(() => {
      if (scrollToId(id) || ++tries > 20) clearInterval(t);
    }, 50);
    return () => clearInterval(t);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  useEffect(() => startSmoothScroll(), []);
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <MotionConfig reducedMotion="user">
        <FilterProvider>
          <a href="#main" className="sr-only z-[70] rounded-full bg-fog px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
            Skip to content
          </a>
          <ScrollManager />
          <Nav />
          <Suspense fallback={<div className="min-h-svh" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </FilterProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
