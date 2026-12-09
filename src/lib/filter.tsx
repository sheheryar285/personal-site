import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { tech: string | null; setTech: (t: string | null) => void };
const FilterCtx = createContext<Ctx>({ tech: null, setTech: () => {} });

export function FilterProvider({ children }: { children: ReactNode }) {
  const [tech, setTech] = useState<string | null>(null);
  return <FilterCtx.Provider value={{ tech, setTech }}>{children}</FilterCtx.Provider>;
}
export const useTechFilter = () => useContext(FilterCtx);

/** Loose match so the skill "React" finds "React 19", "PostgreSQL" finds "PostgreSQL". */
export const techMatches = (projectTech: string[], skill: string) => {
  const s = skill.toLowerCase();
  return projectTech.some((t) => {
    const x = t.toLowerCase();
    return x === s || x.startsWith(s + " ") || x.includes(s);
  });
};
