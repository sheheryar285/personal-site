import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/profile";
import { timeAgo, useGitHub, type GhEvent, type Repo } from "../lib/github";
import { ArrowUpRight, GitHubIcon, Reveal, SectionHeading, trackSpot } from "./ui";

// Repositories to pin first, in this order, when they're public.
const PINNED = ["nutrinest", "fde-learning-journey", "orders-api", "Expression_classification_using_CNN"];

// Used only when a repository has no description on GitHub. Written from each repo's README.
const FALLBACK: Record<string, string> = {
  "fde-learning-journey": "Coursework from the Forward Deployed Engineer program: Python, testing, FastAPI, Docker, SQL and Postgres.",
  "orders-api": "An orders API built with FastAPI and Pydantic: add, find and filter orders, rejecting invalid ones.",
  expression_classification_using_cnn: "A CNN in TensorFlow/Keras that classifies 48×48 face images into seven expressions.",
};
const describe = (r: Repo) => r.description?.trim() || FALLBACK[r.name.toLowerCase()] || "No description yet.";

// Sequential ramp (one hue, dark → light) for the activity heatmap
const RAMP = ["#161c28", "#4a3a2b", "#7a5634", "#b5763e", "#e8a25e"];
const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

function Heatmap({ events }: { events: GhEvent[] }) {
  const [hover, setHover] = useState<{ date: string; n: number } | null>(null);
  const { weeks, total, activeDays } = useMemo(() => {
    const byDay = new Map<string, number>();
    events.forEach((e) => {
      const d = e.created_at.slice(0, 10);
      byDay.set(d, (byDay.get(d) ?? 0) + 1);
    });
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    // 13 columns, Sunday to Saturday, the last one being the current week
    const start = new Date(today);
    start.setUTCDate(start.getUTCDate() - today.getUTCDay() - 12 * 7);
    const weeks: { date: string; n: number; future: boolean }[][] = [];
    for (let w = 0; w < 13; w++) {
      const col = [];
      for (let k = 0; k < 7; k++) {
        const d = new Date(start);
        d.setUTCDate(start.getUTCDate() + w * 7 + k);
        const iso = d.toISOString().slice(0, 10);
        col.push({ date: iso, n: byDay.get(iso) ?? 0, future: d > today });
      }
      weeks.push(col);
    }
    const cells = weeks.flat();
    return { weeks, total: cells.reduce((a, c) => a + c.n, 0), activeDays: cells.filter((c) => c.n > 0).length };
  }, [events]);

  const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow">Recent public activity</p>
        <p className="font-mono text-xs text-mist" aria-live="polite">
          {hover ? `${hover.n} event${hover.n === 1 ? "" : "s"} · ${fmt(hover.date)}` : `${total} events · ${activeDays} active days`}
        </p>
      </div>
      <div
        className="mt-4 grid grid-flow-col grid-cols-[repeat(13,minmax(0,1fr))] grid-rows-7 gap-[3px]"
        role="img"
        aria-label={`GitHub public activity over the last 13 weeks: ${total} events on ${activeDays} days.`}
        onPointerLeave={() => setHover(null)}
      >
        {weeks.map((w) =>
          w.map((c) => (
              <span
                key={c.date}
                onPointerEnter={() => !c.future && setHover(c)}
                className={`aspect-square w-full rounded-[3px] transition-transform hover:scale-110 ${c.future ? "opacity-0" : ""} ${hover?.date === c.date ? "ring-1 ring-fog" : ""}`}
                style={{ background: RAMP[level(c.n)] }}
              />
          )),
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-dim">
        <span>From GitHub's public events feed (the last 100 events).</span>
        <span className="flex items-center gap-1" aria-hidden>
          Less {RAMP.map((c) => <span key={c} className="size-2.5 rounded-[2px]" style={{ background: c }} />)} More
        </span>
      </div>
    </div>
  );
}

function RepoCard({ r, pinned }: { r: Repo; pinned?: boolean }) {
  return (
    <motion.li layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <a
        href={r.html_url}
        target="_blank"
        rel="noreferrer"
        onPointerMove={trackSpot}
        className="spot group flex h-full flex-col rounded-2xl p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <p className="font-medium break-all">{r.name}</p>
          <ArrowUpRight className="size-4 shrink-0 text-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fog" />
        </div>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-mist">{describe(r)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-dim">
          {pinned && <span className="text-apricot">Featured</span>}
          {r.language && <span className="text-mist">{r.language}</span>}
          <span aria-label={`${r.stargazers_count} stars`}>★ {r.stargazers_count}</span>
          <span>Updated {timeAgo(r.pushed_at || r.updated_at)}</span>
        </div>
      </a>
    </motion.li>
  );
}

export default function GitHub() {
  const { data, error, loading } = useGitHub(profile.github);
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("All");
  const [sort, setSort] = useState<"pushed" | "stars" | "name">("pushed");
  const [showAll, setShowAll] = useState(false);

  const repos = useMemo(() => (data?.repos ?? []).filter((r) => !r.fork), [data]);
  const pinned = useMemo(
    () => PINNED.map((n) => repos.find((r) => r.name.toLowerCase() === n.toLowerCase())).filter(Boolean) as Repo[],
    [repos],
  );
  const languages = useMemo(() => {
    const m = new Map<string, number>();
    repos.forEach((r) => r.language && m.set(r.language, (m.get(r.language) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = repos.filter(
      (r) => (lang === "All" || r.language === lang) && (!needle || `${r.name} ${r.description ?? ""}`.toLowerCase().includes(needle)),
    );
    return list.sort((a, b) =>
      sort === "stars" ? b.stargazers_count - a.stargazers_count : sort === "name" ? a.name.localeCompare(b.name) : +new Date(b.pushed_at) - +new Date(a.pushed_at),
    );
  }, [repos, q, lang, sort]);
  const visible = showAll ? filtered : filtered.slice(0, 6);
  const maxLang = languages[0]?.[1] ?? 1;

  return (
    <section id="github" aria-labelledby="gh-title" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="wrap">
        <SectionHeading
          id="gh-title"
          index="06"
          kicker="GitHub"
          title={<>Live from <em className="text-mist">the repo.</em></>}
          intro="This section reads my public GitHub profile when you open the page, so it's never out of date."
        />

        {loading && (
          <div className="grid gap-4 md:grid-cols-3" aria-busy="true" aria-label="Loading GitHub data">
            {[0, 1, 2].map((i) => <div key={i} className="h-48 animate-pulse rounded-3xl bg-ink-2" />)}
          </div>
        )}

        {error && (
          <div className="rounded-3xl border border-line bg-ink-2 p-8 md:p-10">
            <p className="font-serif text-3xl">GitHub didn't answer just now.</p>
            <p className="mt-3 max-w-xl text-mist">
              {error === "rate-limited" ? "GitHub limits how often a browser can ask for public data. Try again in a little while, or" : "Something went wrong loading repositories. You can"} browse the repositories directly on GitHub.
            </p>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6"><GitHubIcon /> github.com/{profile.github}</a>
          </div>
        )}

        {data && (
          <>
            <div className="grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <a href={data.user.html_url} target="_blank" rel="noreferrer" onPointerMove={trackSpot} className="spot group flex h-full flex-col rounded-3xl p-7">
                  <div className="flex items-center gap-4">
                    <img src={data.user.avatar_url + "&s=96"} alt="" width={48} height={48} className="size-12 rounded-full" loading="lazy" />
                    <div>
                      <p className="font-medium">@{data.user.login}</p>
                      <p className="text-sm text-dim">On GitHub since {new Date(data.user.created_at).getFullYear()}</p>
                    </div>
                  </div>
                  <dl className="mt-8 grid grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs text-dim">Public repositories</dt>
                      <dd className="font-serif text-5xl">{data.user.public_repos}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-dim">Languages</dt>
                      <dd className="font-serif text-5xl">{languages.length}</dd>
                    </div>
                  </dl>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm">Open profile <ArrowUpRight /></span>
                </a>
              </Reveal>
              <Reveal delay={0.05} className="rounded-3xl border border-line bg-ink-2 p-7 lg:col-span-5">
                {data.events.length > 0 ? <Heatmap events={data.events} /> : <p className="text-mist">No recent public activity to show.</p>}
              </Reveal>
              <Reveal delay={0.1} className="rounded-3xl border border-line bg-ink-2 p-7 lg:col-span-3">
                <p className="eyebrow">Main language by repo</p>
                <ul className="mt-5 space-y-3">
                  {languages.map(([l, n]) => (
                    <li key={l}>
                      <div className="flex justify-between text-sm"><span>{l}</span><span className="font-mono text-dim">{n}</span></div>
                      <div className="mt-1.5 h-1 rounded-full bg-ink-3">
                        <div className="h-1 rounded-full bg-glacier" style={{ width: `${(n / maxLang) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {pinned.length > 0 && (
              <>
                <Reveal><p className="eyebrow mt-16 mb-5">Featured repositories</p></Reveal>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {pinned.map((r) => <RepoCard key={r.name} r={r} pinned />)}
                </ul>
              </>
            )}

            <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
              <p className="eyebrow">Repository explorer</p>
              <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                <label className="flex-1 sm:w-56 sm:flex-none">
                  <span className="sr-only">Search repositories</span>
                  <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search repositories"
                    className="h-10 w-full rounded-full border border-line bg-ink-2 px-4 text-sm placeholder:text-dim focus:outline-none focus-visible:outline-2" />
                </label>
                <label>
                  <span className="sr-only">Sort repositories</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-10 rounded-full border border-line bg-ink-2 px-4 text-sm">
                    <option value="pushed">Recently updated</option>
                    <option value="stars">Most stars</option>
                    <option value="name">Name</option>
                  </select>
                </label>
              </div>
            </div>
            <div role="group" aria-label="Filter repositories by language" className="mt-4 flex flex-wrap gap-2">
              {["All", ...languages.map(([l]) => l)].map((l) => (
                <button key={l} type="button" className="chip" aria-pressed={lang === l} onClick={() => setLang(l)}>{l}</button>
              ))}
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((r) => <RepoCard key={r.name} r={r} />)}
              </AnimatePresence>
            </ul>
            {filtered.length === 0 && <p className="mt-6 text-mist">No repositories match.</p>}
            {filtered.length > 6 && (
              <button type="button" onClick={() => setShowAll((s) => !s)} className="btn btn-ghost mt-8 h-10 text-sm">
                {showAll ? "Show fewer" : `Show all ${filtered.length}`}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
