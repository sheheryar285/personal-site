import { useMemo, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { projects, statusOrder, type Category, type Project, type Status } from "../data/projects";
import { techMatches, useTechFilter } from "../lib/filter";
import ProjectArt from "./ProjectArt";
import { accentVar, ArrowRight, ArrowUpRight, GitHubIcon, Reveal, SectionHeading, StatusBadge, trackSpot } from "./ui";

function FeaturedCard({ p, big, index }: { p: Project; big?: boolean; index: number }) {
  return (
    <Reveal delay={index * 0.06} className={big ? "md:col-span-7" : "md:col-span-5"}>
      <Link
        to={`/projects/${p.slug}`}
        onPointerMove={trackSpot}
        style={accentVar(p.accent)}
        className="spot group flex h-full flex-col overflow-hidden rounded-[1.75rem] hover:-translate-y-1"
        aria-label={`${p.title} case study`}
      >
        <div className="relative h-56 overflow-hidden border-b border-line md:h-64">
          {p.cover ? (
            <>
              <img
                src={import.meta.env.BASE_URL + p.cover}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:opacity-100"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-ink-2/60" />
            </>
          ) : (
            <div className="absolute inset-0 opacity-70 transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:opacity-100">
              <ProjectArt slug={p.slug} accent={p.accent} />
            </div>
          )}
          <span className="absolute top-5 left-6 font-mono text-xs text-dim">0{index + 1}</span>
          <span className="absolute top-5 right-6"><StatusBadge status={p.status} /></span>
        </div>
        <div className="flex flex-1 flex-col p-7 md:p-8">
          {p.context && <p className="text-sm text-dim">{p.context}</p>}
          {p.role && <p className="mt-1 text-sm text-mist">{p.role.split(":")[0]}</p>}
          <h3 className="mt-1 font-serif text-4xl leading-none md:text-5xl">{p.title}</h3>
          <p className="mt-4 max-w-xl leading-relaxed text-mist text-pretty">{p.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.tech.slice(0, big ? 6 : 4).map((t) => <span key={t} className="chip text-xs">{t}</span>)}
            {p.tech.length > (big ? 6 : 4) && <span className="chip text-xs">+{p.tech.length - (big ? 6 : 4)}</span>}
          </div>
          <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-fog">
            Read the case study <ArrowRight />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function ExplorerRow({ p }: { p: Project }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div onPointerMove={trackSpot} style={accentVar(p.accent)} className="spot group relative flex h-full flex-col rounded-3xl p-6">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge status={p.status} />
          <span className="font-mono text-xs text-dim">{p.category}{p.year ? ` · ${p.year}` : ""}</span>
        </div>
        <h3 className="mt-6 font-serif text-3xl leading-tight">
          {/* Stretched link: the whole card opens the case study */}
          <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
            {p.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{p.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 4).map((t) => <span key={t} className="chip text-[0.7rem]">{t}</span>)}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5 text-fog">
            {p.status === "Concept" ? "See the concept" : "Case study"} <ArrowRight />
          </span>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-mist hover:text-fog" aria-label={`${p.title} source code on GitHub`}>
              <GitHubIcon /> Code <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>
      </div>
    </motion.li>
  );
}

const categories: (Category | "All")[] = ["All", "Full-stack", "Backend", "AI & ML", "Embedded", "Curriculum", "Data"];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const { tech, setTech } = useTechFilter();
  const [status, setStatus] = useState<Status | "All">("All");
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (status === "All" || p.status === status) &&
        (cat === "All" || p.category === cat) &&
        (!tech || techMatches(p.tech, tech)) &&
        (!needle || [p.title, p.tagline, p.summary, ...p.tech].join(" ").toLowerCase().includes(needle)),
    );
  }, [status, cat, tech, q]);

  const count = (s: Status | "All") => (s === "All" ? projects.length : projects.filter((p) => p.status === s).length);
  const reset = () => { setStatus("All"); setCat("All"); setTech(null); setQ(""); };

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="projects-title"
          index="04"
          kicker="Selected work"
          title={<>Things I've built <em className="text-mist">and designed.</em></>}
          intro="Every project is labelled honestly: completed, in progress, prototype, or concept (designed but not built yet)."
        />

        <div className="grid gap-4 md:grid-cols-12">
          {featured.map((p, i) => <FeaturedCard key={p.slug} p={p} index={i} big={i === 0 || i === 3} />)}
        </div>

        {/* ---------- Explorer ---------- */}
        <div id="explorer" className="mt-32 scroll-mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Project explorer</p>
              <h3 className="mt-3 font-serif text-4xl md:text-5xl">All projects</h3>
            </div>
            <label className="relative w-full sm:w-72">
              <span className="sr-only">Search projects</span>
              <svg viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name or tech"
                className="h-11 w-full rounded-full border border-line bg-ink-2 pr-4 pl-11 text-sm placeholder:text-dim focus:border-line-2 focus:outline-none focus-visible:outline-2"
              />
            </label>
          </Reveal>

          <div className="mt-8 space-y-3">
            <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
              {(["All", ...statusOrder] as const).map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={status === s} onClick={() => setStatus(s)}>
                  {s} <span className="font-mono text-[0.65rem] opacity-60">{count(s)}</span>
                </button>
              ))}
            </div>
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
              ))}
              {tech && (
                <button type="button" className="chip border-apricot/60 text-apricot" onClick={() => setTech(null)} aria-label={`Remove skill filter ${tech}`}>
                  Skill: {tech} <span aria-hidden>×</span>
                </button>
              )}
            </div>
          </div>

          <p className="mt-6 text-sm text-dim" aria-live="polite">
            Showing {list.length} of {projects.length}
          </p>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => <ExplorerRow key={p.slug} p={p} />)}
            </AnimatePresence>
          </ul>
          {list.length === 0 && (
            <div className="rounded-3xl border border-dashed border-line-2 p-12 text-center">
              <p className="text-mist">No projects match these filters.</p>
              <button type="button" onClick={reset} className="btn btn-ghost mt-5 h-10 text-sm">Clear filters</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
