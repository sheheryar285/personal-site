import { useEffect, useState } from "react";

// Live data from the public GitHub REST API (no token: 60 requests/hour per
// visitor IP). Responses are cached in sessionStorage for 30 minutes so normal
// browsing makes only 3 requests per visit.

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  topics?: string[];
};
export type User = { login: string; avatar_url: string; html_url: string; public_repos: number; followers: number; created_at: string; bio: string | null };
export type GhEvent = { type: string; created_at: string; repo: { name: string } };

const TTL = 30 * 60 * 1000;

async function cached<T>(url: string): Promise<T> {
  const key = "gh:" + url;
  try {
    const hit = sessionStorage.getItem(key);
    if (hit) {
      const { t, d } = JSON.parse(hit);
      if (Date.now() - t < TTL) return d as T;
    }
  } catch { /* storage unavailable: just fetch */ }
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(res.status === 403 || res.status === 429 ? "rate-limited" : `GitHub returned ${res.status}`);
  const d = (await res.json()) as T;
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch { /* full or blocked */ }
  return d;
}

export type GitHubData = { user: User; repos: Repo[]; events: GhEvent[] };

export function useGitHub(login: string) {
  const [state, setState] = useState<{ data?: GitHubData; error?: string; loading: boolean }>({ loading: true });

  useEffect(() => {
    let alive = true;
    const base = "https://api.github.com/users/" + login;
    Promise.all([
      cached<User>(base),
      cached<Repo[]>(`${base}/repos?per_page=100&sort=pushed`),
      // Events are optional: the heatmap hides itself if they fail
      cached<GhEvent[]>(`${base}/events/public?per_page=100`).catch(() => [] as GhEvent[]),
    ])
      .then(([user, repos, events]) => alive && setState({ data: { user, repos, events }, loading: false }))
      .catch((e: Error) => alive && setState({ error: e.message, loading: false }));
    return () => { alive = false; };
  }, [login]);

  return state;
}

export function timeAgo(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const units: [number, Intl.RelativeTimeFormatUnit][] = [[31536000, "year"], [2592000, "month"], [604800, "week"], [86400, "day"], [3600, "hour"], [60, "minute"]];
  const fmt = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [sec, unit] of units) if (s >= sec) return fmt.format(-Math.floor(s / sec), unit);
  return "just now";
}
