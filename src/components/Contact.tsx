import { useState } from "react";
import { profile } from "../data/profile";
import { ArrowUpRight, DownloadIcon, GitHubIcon, LinkedInIcon, Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.linkedinUrl, icon: <LinkedInIcon className="size-5" />, note: "Experience & network" },
    { label: "GitHub", href: profile.githubUrl, icon: <GitHubIcon className="size-5" />, note: `@${profile.github}` },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-24 overflow-hidden border-t border-line py-28 md:py-44">
      <div aria-hidden className="pointer-events-none absolute -bottom-1/2 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#e8a25e22,transparent_60%)]" />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow"><span className="text-apricot">07</span> / Let's collaborate</p>
          <h2 id="contact-title" className="mt-8 max-w-5xl font-serif text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] tracking-tight text-balance">
            Let's bring AI into <em className="text-apricot">more classrooms.</em>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist">
            I'm glad to hear about teaching, curriculum projects, AI tools for education, and engineering roles where AI meets the people who use it.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid gap-4 md:grid-cols-12">
          <div className="glass flex flex-col justify-between gap-8 rounded-[1.75rem] p-8 md:col-span-7 md:p-10">
            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${profile.email}`} className="link-u mt-3 inline-block font-serif text-3xl break-all md:text-5xl">{profile.email}</a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">Write to me <ArrowUpRight /></a>
              <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
                {copied ? "Copied ✓" : "Copy address"}
              </button>
            </div>
          </div>
          <div className="grid gap-4 md:col-span-5">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="group glass flex items-center justify-between rounded-[1.75rem] p-6 transition-colors hover:border-line-2">
                <span className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-full bg-ink-3">{l.icon}</span>
                  <span>
                    <span className="block text-lg">{l.label}</span>
                    <span className="block text-sm text-dim">{l.note}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 text-dim transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fog" />
              </a>
            ))}
            <a href={import.meta.env.BASE_URL + profile.cvUrl} download className="group glass flex items-center justify-between rounded-[1.75rem] p-6 transition-colors hover:border-line-2">
              <span className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full bg-ink-3"><DownloadIcon className="size-5" /></span>
                <span>
                  <span className="block text-lg">Curriculum vitae</span>
                  <span className="block text-sm text-dim">PDF · 3 pages</span>
                </span>
              </span>
              <ArrowUpRight className="size-5 rotate-90 text-dim group-hover:text-fog" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
