import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { projectBySlug, projects } from "../data/projects";
import ProjectArt from "../components/ProjectArt";
import FlowDiagram from "../components/case/FlowDiagram";
import OrderFlow from "../components/case/OrderFlow";
import { EnergyChart, Simulator } from "../components/case/SmartClassroom";
import CodeViewer from "../components/case/CodeViewer";
import Gallery from "../components/case/Gallery";
import sketchSrc from "../../firmware/smart_classroom/smart_classroom.ino?raw";
import logicSrc from "../../firmware/smart_classroom/classroom_logic.h?raw";
import testSrc from "../../firmware/test/test_logic.cpp?raw";
import { accentVar, ArrowRight, ArrowUpRight, GitHubIcon, Reveal, StatusBadge } from "../components/ui";
import NotFound from "./NotFound";

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-12 md:grid-cols-12 md:gap-10">
      <h2 className="eyebrow md:col-span-3 md:pt-1.5">{label}</h2>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </Reveal>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const p = projectBySlug(slug);

  useEffect(() => {
    if (p) document.title = `${p.title} | Sheher Yar`;
  }, [p]);

  if (!p) return <NotFound />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const isConcept = p.status === "Concept";

  return (
    <main id="main" style={accentVar(p.accent)}>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/2 opacity-40 md:block [mask-image:linear-gradient(to_left,black,transparent)]">
          <ProjectArt slug={p.slug} accent={p.accent} />
        </div>
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="text-sm text-dim">
            <Link to="/#projects" className="link-u hover:text-fog">Projects</Link> <span aria-hidden>/</span> <span className="text-mist">{p.title}</span>
          </nav>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <StatusBadge status={p.status} />
            <span className="font-mono text-xs text-dim uppercase">{p.category}{p.year ? ` · ${p.year}` : ""}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-5xl font-serif text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-tight"
          >
            {p.title}
          </motion.h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-mist text-pretty">{p.tagline}</p>
          {p.context && <p className="mt-4 text-sm" style={{ color: p.accent }}>{p.context}</p>}
          {p.role && (
            <p className="mt-2 text-sm text-mist">
              <span className="font-mono text-xs tracking-wider text-dim uppercase">My role · </span>
              {p.role}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-primary"><GitHubIcon /> View source <ArrowUpRight /></a>
            )}
            {p.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost">{l.label} <ArrowUpRight /></a>
            ))}
            <Link to="/#explorer" className="btn btn-ghost">All projects</Link>
          </div>
        </div>
      </header>

      <div className="wrap pb-24">
        {isConcept && (
          <Reveal className="my-10 rounded-2xl border border-dashed border-line-2 p-5 text-mist">
            <strong className="font-medium text-fog">This is a concept.</strong> It's designed but not built yet, so there's no code or results to show. Everything below describes the plan.
          </Reveal>
        )}

        <Block label="Overview">
          <p className="font-serif text-3xl leading-snug text-pretty md:text-4xl">{p.summary}</p>
        </Block>

        {p.gallery && p.gallery.length > 0 && (
          <Block label="Screens">
            <Gallery shots={p.gallery} />
          </Block>
        )}

        <Block label="The problem">
          <p className="max-w-3xl text-lg leading-relaxed text-mist">{p.problem}</p>
        </Block>

        <Block label={isConcept ? "Proposed solution" : "The solution"}>
          <p className="max-w-3xl text-lg leading-relaxed text-mist">{p.solution}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-2xl border border-line bg-ink-2 p-4 text-sm leading-relaxed">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: p.accent }} />
                {h}
              </li>
            ))}
          </ul>
        </Block>

        {p.diagram && (
          <Block label={isConcept ? "Proposed architecture" : "Architecture"}>
            <FlowDiagram kind={p.diagram} accent={p.accent} />
          </Block>
        )}

        {p.slug === "nutrinest" && (
          <Block label="How an order works">
            <OrderFlow />
          </Block>
        )}

        {p.slug === "smart-classroom" && (
          <>
            <Block label="Interactive">
              <Simulator />
            </Block>
            <Block label="Results">
              <EnergyChart />
            </Block>
            <Block label="Firmware · C++">
              <p className="mb-6 max-w-3xl leading-relaxed text-mist">
                The decision logic lives in a plain C++ header with no Arduino calls, so it is unit-tested on a computer; the sketch adds the sensors, relays and LCD around it.
              </p>
              <CodeViewer
                files={[
                  { name: "smart_classroom.ino", code: sketchSrc },
                  { name: "classroom_logic.h", code: logicSrc },
                  { name: "test_logic.cpp", code: testSrc },
                ]}
                note="Reference implementation written from the project report. Pins, sensor models and thresholds are assumptions; calibrate them in the real room."
              />
            </Block>
          </>
        )}

        {p.sections?.map((s) => (
          <Block key={s.heading} label={s.heading}>
            {s.body && <p className="max-w-3xl text-lg leading-relaxed text-mist">{s.body}</p>}
            {s.points && (
              <ol className="max-w-3xl space-y-3">
                {s.points.map((pt, n) => (
                  <li key={pt} className="flex gap-4 text-lg leading-relaxed text-mist">
                    <span className="w-6 shrink-0 pt-1 font-mono text-xs text-dim">{String(n + 1).padStart(2, "0")}</span>
                    {pt}
                  </li>
                ))}
              </ol>
            )}
          </Block>
        ))}

        <Block label="Technology">
          <ul className="flex flex-wrap gap-2">
            {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>
        </Block>


        {p.note && (
          <Reveal className="mt-4 rounded-2xl bg-ink-2 p-5 text-sm text-dim">
            <span className="text-mist">Note:</span> {p.note}
          </Reveal>
        )}

        {/* Next project */}
        <Link to={`/projects/${next.slug}`} className="group mt-20 block rounded-[1.75rem] border border-line p-8 transition-colors hover:border-line-2 md:p-12" style={accentVar(next.accent)}>
          <p className="eyebrow">Next project</p>
          <div className="mt-4 flex items-end justify-between gap-6">
            <p className="font-serif text-5xl leading-none transition-colors group-hover:text-[var(--accent)] md:text-7xl">{next.title}</p>
            <ArrowRight className="arrow size-8 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
          </div>
        </Link>
      </div>
    </main>
  );
}
