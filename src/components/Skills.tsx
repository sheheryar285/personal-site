import { skillGroups } from "../data/profile";
import { projects } from "../data/projects";
import { techMatches, useTechFilter } from "../lib/filter";
import { scrollToId } from "../lib/scroll";
import { Reveal, SectionHeading, trackSpot } from "./ui";

const groupAccent = ["#e8a25e", "#8ec5e8", "#6ccb8f", "#c9a7f2"];

export default function Skills() {
  const { setTech } = useTechFilter();
  // Only real, built work counts as evidence for a skill
  const evidence = (skill: string) => projects.filter((p) => p.status !== "Concept" && techMatches(p.tech, skill)).length;

  const pick = (skill: string) => {
    setTech(skill);
    requestAnimationFrame(() => scrollToId("explorer"));
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="skills-title"
          index="03"
          kicker="Skills"
          title={<>A toolkit with <em className="text-mist">receipts.</em></>}
          intro="Skills with a number beside them are linked to projects. Select one to see the work that uses it."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.name} delay={gi * 0.06}>
              <div onPointerMove={trackSpot} className="spot h-full rounded-3xl p-7 md:p-9" style={{ ["--accent" as string]: groupAccent[gi] }}>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-serif text-3xl">{g.name}</h3>
                    <p className="mt-1 text-sm text-dim">{g.blurb}</p>
                  </div>
                  <span aria-hidden className="font-mono text-xs text-dim">{String(g.skills.length).padStart(2, "0")}</span>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {g.skills.map((s) => {
                    const n = evidence(s);
                    return (
                      <li key={s}>
                        {n > 0 ? (
                          <button type="button" className="chip" onClick={() => pick(s)} aria-label={`${s}: show ${n} project${n > 1 ? "s" : ""}`}>
                            {s}
                            <span className="rounded-full bg-ink-3 px-1.5 font-mono text-[0.65rem] text-fog">{n}</span>
                          </button>
                        ) : (
                          <span className="chip">{s}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
