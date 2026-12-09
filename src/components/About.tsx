import { profile, languages } from "../data/profile";
import { Reveal, SectionHeading } from "./ui";

const path = [
  { year: "2019", label: "Mathematics", text: "BS at Karakoram International University, Gilgit." },
  { year: "2023", label: "Data Science & AI", text: "NUST: machine learning, deep learning, NLP." },
  { year: "2024", label: "The classroom", text: "Teaching mathematics, then AI and coding." },
  { year: "2025", label: "Curriculum & building", text: "Designing curricula and shipping full-stack and embedded projects." },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="about-title"
          index="01"
          kicker="About"
          title={<>From the mountains <em className="text-mist">to the model.</em></>}
        />

        <div className="grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <figure className="flex items-center gap-4 md:block">
              <div className="relative w-24 shrink-0 md:w-36">
                <img
                  src={import.meta.env.BASE_URL + profile.photo}
                  width={123}
                  height={140}
                  alt="Portrait of Sheher Yar in a dark suit and tie"
                  className="aspect-[123/140] w-full rounded-2xl object-cover grayscale-[35%] contrast-[1.05]"
                />
                <div aria-hidden className="absolute -inset-px rounded-2xl ring-1 ring-line-2 ring-inset" />
              </div>
              <figcaption className="md:mt-5">
                <p className="font-serif text-2xl">{profile.name}</p>
                <p className="text-sm text-dim">{profile.location}</p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="space-y-6 text-lg leading-relaxed text-mist md:col-span-6">
            <Reveal>
              <p className="font-serif text-3xl leading-snug text-fog text-pretty md:text-[2.15rem]">
                I grew up in Gilgit-Baltistan and studied mathematics, then data science and AI. Now I spend my days making technology make sense to people.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                At <span className="text-fog">LearnOBots</span> I teach AI and STEAM in Islamabad Model Schools under the Federal Directorate of Education, turning Python, machine learning and robotics into age-appropriate, hands-on lessons.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                At <span className="text-fog">ZICT / CAICC</span> I design technology curricula and manuals for global learning programs, including a Grades 9–12 curriculum and its alignment with Colorado CTE standards.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                Teaching shapes what I build: a full-stack store, tested APIs on real databases, an Arduino energy system, and tools that help curriculum reviewers. I'm now training as a forward deployed engineer, where AI meets the people who use it.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-3">
            <p className="eyebrow mb-4">Languages</p>
            <ul className="space-y-2">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                  <span>{l.name}</span>
                  <span className="text-sm text-dim">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* The path, as a horizontal line on desktop */}
        <ol className="mt-24 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {path.map((p, i) => (
            <Reveal as="li" key={p.year} delay={i * 0.08} className="group relative bg-ink p-7 transition-colors duration-500 hover:bg-ink-2">
              <p className="font-mono text-xs text-apricot">{p.year}</p>
              <p className="mt-10 font-serif text-3xl">{p.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-dim">{p.text}</p>
              <span aria-hidden className="absolute top-7 right-7 font-mono text-xs text-line-2 transition-colors group-hover:text-mist">0{i + 1}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
