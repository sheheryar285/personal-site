import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { motion } from "motion/react";
import { statusStyle, type Status } from "../data/projects";

export function Reveal({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ index, kicker, title, intro, id }: { index: string; kicker: string; title: ReactNode; intro?: ReactNode; id?: string }) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
      <p className="eyebrow md:col-span-3 md:pt-4">
        <span className="text-apricot">{index}</span> / {kicker}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist text-pretty">{intro}</p>}
      </div>
    </Reveal>
  );
}

export function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  const s = statusStyle[status];
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-wider uppercase text-mist ${className}`}>
      <span aria-hidden className="relative inline-flex size-2">
        {status === "In progress" && <span className="absolute inline-flex size-full animate-ping rounded-full opacity-60" style={{ background: s.dot }} />}
        <span className="relative inline-flex size-2 rounded-full" style={{ background: status === "Concept" ? "transparent" : s.dot, border: `1.5px solid ${s.dot}` }} />
      </span>
      {s.label}
    </span>
  );
}

/** Pointer-follow spotlight: set --x / --y on the element for .spot::before. */
export function trackSpot(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export const accentVar = (c: string) => ({ "--accent": c }) as CSSProperties;

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function ArrowRight({ className = "size-4 arrow" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15Zm4.94 12.24V6.17H2.53v7.22h2.4Zm-1.2-8.2c.84 0 1.36-.56 1.36-1.25-.01-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .69.52 1.25 1.33 1.25h.01Zm4.9 8.2V9.36c0-.22.02-.43.08-.59.18-.43.57-.88 1.23-.88.87 0 1.22.66 1.22 1.64v3.86h2.4V9.25c0-2.22-1.18-3.25-2.77-3.25-1.28 0-1.86.7-2.18 1.2v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22h2.4Z" />
    </svg>
  );
}
export function DownloadIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
