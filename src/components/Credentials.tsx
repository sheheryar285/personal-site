import { certifications, education, learning } from "../data/profile";
import { accentVar, ArrowUpRight, Reveal, SectionHeading, trackSpot } from "./ui";

export default function Credentials() {
  const headline = certifications.filter((c) => c.highlight);
  const rest = certifications.filter((c) => !c.highlight);

  return (
    <section id="credentials" aria-labelledby="cred-title" className="scroll-mt-24 border-t border-line bg-ink-2/40 py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="cred-title"
          index="05"
          kicker="Education & certifications"
          title={<>Mathematics first, <em className="text-mist">then machines.</em></>}
        />

        {/* Headline credentials, in their issuers' colours */}
        <div className="grid gap-4 md:grid-cols-2">
          {headline.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <article onPointerMove={trackSpot} style={accentVar(c.brand)} className="spot relative h-full overflow-hidden rounded-[1.75rem] p-8 md:p-10">
                <div aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: c.brand }} />
                <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-20 blur-3xl" style={{ background: c.brand }} />
                <div className="flex items-start justify-between gap-6">
                  <span aria-hidden className="grid size-14 place-items-center rounded-2xl font-mono text-lg font-medium text-white" style={{ background: c.brand }}>
                    {c.mark}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-dim uppercase">Certification</span>
                </div>
                <p className="mt-10 text-sm" style={{ color: c.brand }}>{c.issuer}</p>
                <h3 className="mt-1 font-serif text-4xl md:text-5xl">{c.title}</h3>
                {c.dates && <p className="mt-3 text-sm text-dim">{c.dates}</p>}
                {c.detail && <p className="mt-4 leading-relaxed text-mist">{c.detail}</p>}
                {c.credentialUrl ? (
                  <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="link-u mt-6 inline-flex items-center gap-1.5 text-sm">
                    Verify credential <ArrowUpRight />
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <div>
            <Reveal><p className="eyebrow mb-6">Education</p></Reveal>
            <ol className="space-y-px">
              {education.map((e, i) => (
                <Reveal as="li" key={e.school} delay={i * 0.05} className="border-t border-line py-6">
                  <p className="font-mono text-xs text-dim">{e.start} — {e.end}</p>
                  <h3 className="mt-2 font-serif text-2xl md:text-3xl">{e.degree}</h3>
                  <p className="mt-1 text-mist">{e.school}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <Reveal><p className="eyebrow mb-6">More certifications</p></Reveal>
            <ol>
              {rest.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.05} className="flex gap-5 border-t border-line py-6">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl font-mono text-xs text-white" style={{ background: c.brand }}>{c.mark}</span>
                  <div>
                    {c.dates && <p className="font-mono text-xs text-dim">{c.dates}</p>}
                    <h3 className="mt-1 text-lg font-medium">{c.title}</h3>
                    <p className="text-sm text-glacier">{c.issuer}</p>
                    {c.detail && <p className="mt-2 text-sm leading-relaxed text-mist">{c.detail}</p>}
                  </div>
                </Reveal>
              ))}
              <Reveal as="li" className="flex gap-5 border-t border-line py-6">
                <span aria-hidden className="relative grid size-10 shrink-0 place-items-center rounded-xl border border-dashed border-apricot/60">
                  <span className="size-2 animate-pulse rounded-full bg-apricot" />
                </span>
                <div>
                  <p className="font-mono text-xs text-apricot">In progress</p>
                  <h3 className="mt-1 text-lg font-medium">{learning.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{learning.detail}</p>
                  <a href={learning.url} target="_blank" rel="noreferrer" className="link-u mt-2 inline-flex items-center gap-1 text-sm">
                    Coursework on GitHub <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </Reveal>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
