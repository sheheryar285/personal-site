import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { experience } from "../data/profile";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });

  return (
    <section id="experience" aria-labelledby="exp-title" className="scroll-mt-24 border-t border-line bg-ink-2/40 py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="exp-title"
          index="02"
          kicker="Experience"
          title={<>Teaching, designing, <em className="text-mist">building.</em></>}
          intro="Five roles across classrooms, camps and curriculum teams, each one turning technology into something people can learn and use."
        />

        <ol ref={list} className="relative md:ml-[25%]">
          {/* Timeline rail that draws itself as you scroll */}
          <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
          <motion.div aria-hidden style={{ scaleY: scrollYProgress }} className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-apricot to-glacier" />

          {experience.map((e, i) => (
            <Reveal as="li" key={e.org + e.role} delay={i * 0.04} className="relative pb-14 pl-10 last:pb-0">
              <span aria-hidden className={`absolute top-2 left-0 size-[11px] rounded-full border-2 ${e.current ? "border-apricot bg-ink" : "border-line-2 bg-ink"}`}>
                {e.current && <span className="absolute inset-[2px] rounded-full bg-apricot" />}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="font-mono text-xs tracking-wider text-dim uppercase">
                  {e.start} — {e.end}
                  {e.current && <span className="ml-3 rounded-full border border-apricot/40 px-2 py-0.5 text-apricot">Now</span>}
                </p>
                {e.place && <p className="text-sm text-dim">{e.place}</p>}
              </div>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl">{e.role}</h3>
              <p className="mt-1 text-glacier">{e.org}</p>
              {e.summary && <p className="mt-4 max-w-2xl leading-relaxed text-mist">{e.summary}</p>}
              {e.points && (
                <ul className="mt-4 max-w-2xl space-y-2">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-mist">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-2" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
