import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile } from "../data/profile";
import { ArrowRight, DownloadIcon } from "./ui";

const HeroScene = lazy(() => import("./HeroScene"));

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const roles = ["AI & Data Science", "Curriculum Design", "Full-stack Development", "STEAM Teaching"];

export default function Hero() {
  const reduce = useReducedMotion() ?? false;
  const [gl, setGl] = useState(false);
  const [role, setRole] = useState(0);
  const { scrollY } = useScroll();
  const sceneOpacity = useTransform(scrollY, [0, 700], [1, 0.15]);
  const textY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -80]);

  useEffect(() => setGl(webglAvailable()), []);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setRole((r) => (r + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const line = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const } }),
  };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* 3D terrain */}
      <motion.div style={{ opacity: sceneOpacity }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#1d2a3d_0%,transparent_60%)]" />
        {gl && (
          <Suspense fallback={null}>
            <HeroScene still={reduce} />
          </Suspense>
        )}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/80 via-ink/20 to-transparent md:w-2/3" />
      </motion.div>

      <motion.div style={{ y: textY }} className="wrap flex flex-1 flex-col justify-end pt-32 pb-14 md:pb-20">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 1 }} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 text-fog">
            <span className="relative inline-flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-moss opacity-60" />
              <span className="relative size-2 rounded-full bg-moss" />
            </span>
            Open to collaboration
          </span>
          <span aria-hidden>·</span>
          <span>35.92°N 74.31°E → Islamabad</span>
        </motion.p>

        <h1 id="hero-title" className="mt-8 font-serif text-[clamp(3.4rem,11vw,10.5rem)] leading-[0.86] tracking-[-0.02em]">
          <span className="sr-only">{profile.name}: </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" variants={line} initial="hidden" animate="show" custom={0}>I make AI</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span className="block italic text-apricot" variants={line} initial="hidden" animate="show" custom={1}>teachable.</motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid gap-10 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-mist text-pretty md:text-xl">
              I'm <span className="text-fog">Sheher Yar</span>, a mathematician turned AI educator from Gilgit-Baltistan. I teach AI and STEAM in Islamabad, design technology curricula for global programs, and build with the tools I teach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#projects" className="btn btn-primary">
                Explore my work <ArrowRight />
              </Link>
              <a href={import.meta.env.BASE_URL + profile.cvUrl} download className="btn btn-ghost">
                <DownloadIcon /> Download CV
              </a>
            </div>
          </div>
          <div className="md:col-span-5 md:justify-self-end md:text-right">
            <p className="eyebrow">Currently working in</p>
            <p className="sr-only">{roles.join(", ")}</p>
            <p aria-hidden className="relative mt-2 h-10 overflow-hidden font-serif text-3xl">
              <motion.span key={role} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="block">
                {roles[role]}
              </motion.span>
            </p>
          </div>
        </motion.div>
      </motion.div>

      <div aria-hidden className="wrap flex items-center justify-between pb-6 font-mono text-[0.7rem] tracking-widest text-dim uppercase">
        <span>Scroll</span>
        <span className="h-px flex-1 mx-4 bg-gradient-to-r from-line-2 via-line to-transparent" />
        <span>Portfolio · 2026</span>
      </div>
    </section>
  );
}
