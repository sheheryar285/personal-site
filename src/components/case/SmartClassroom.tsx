import { useState } from "react";
import { motion } from "motion/react";

// Thresholds are illustrative: the project report says "predefined conditions"
// without publishing the exact values.
const DARK_BELOW = 40; // % ambient light
const FAN_FROM = 26; // °C

function Relay({ label, on, icon }: { label: string; on: boolean; icon: "bulb" | "fan" }) {
  return (
    <div className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-500 ${on ? "border-moss/60 bg-moss/10" : "border-line bg-ink"}`}>
      <span className="grid size-12 place-items-center rounded-xl bg-ink-3">
        {icon === "bulb" ? (
          <svg viewBox="0 0 24 24" className="size-6" fill={on ? "#f6d58a" : "none"} stroke={on ? "#f6d58a" : "#7f889a"} strokeWidth="1.5" aria-hidden>
            <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
          </svg>
        ) : (
          <motion.svg viewBox="0 0 24 24" className="size-6" fill="none" stroke={on ? "#8ec5e8" : "#7f889a"} strokeWidth="1.5" aria-hidden
            animate={on ? { rotate: 360 } : { rotate: 0 }} transition={on ? { repeat: Infinity, duration: 0.8, ease: "linear" } : { duration: 0.6 }}>
            <circle cx="12" cy="12" r="2" />
            {[0, 120, 240].map((a) => <ellipse key={a} cx="12" cy="6" rx="2.6" ry="4" transform={`rotate(${a} 12 12)`} />)}
          </motion.svg>
        )}
      </span>
      <div>
        <p className="text-sm text-dim">{label} relay</p>
        <p className={`font-mono text-lg ${on ? "text-moss" : "text-mist"}`}>{on ? "ON" : "OFF"}</p>
      </div>
    </div>
  );
}

export function Simulator() {
  const [count, setCount] = useState(0);
  const [light, setLight] = useState(30);
  const [temp, setTemp] = useState(29);

  // The algorithm from the report, step for step
  const occupied = count > 0;
  const lights = occupied && light < DARK_BELOW;
  const fan = occupied && temp >= FAN_FROM;
  const status = !occupied ? "EMPTY:ALL OFF" : `L:${lights ? "ON " : "OFF"} F:${fan ? "ON " : "OFF"}`;

  return (
    <div className="rounded-[1.75rem] border border-line bg-ink-2 p-6 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="eyebrow">Try the logic</p>
        <p className="text-xs text-dim">Thresholds here are illustrative: dark below {DARK_BELOW}% light, fan from {FAN_FROM} °C.</p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <p className="text-sm text-mist">Doorway IR sensors</p>
            <div className="mt-3 flex items-center gap-3">
              <button type="button" className="btn btn-ghost h-11" onClick={() => setCount((c) => c + 1)}>Student enters</button>
              <button type="button" className="btn btn-ghost h-11" onClick={() => setCount((c) => Math.max(0, c - 1))}>Student leaves</button>
            </div>
            <p className="mt-2 text-xs text-dim">The count never goes below zero.</p>
          </div>
          <label className="block">
            <span className="flex justify-between text-sm text-mist"><span>LDR · ambient light</span><span className="font-mono text-fog">{light}%</span></span>
            <input type="range" className="range mt-3" min={0} max={100} value={light} onChange={(e) => setLight(+e.target.value)} />
          </label>
          <label className="block">
            <span className="flex justify-between text-sm text-mist"><span>Room temperature</span><span className="font-mono text-fog">{temp} °C</span></span>
            <input type="range" className="range mt-3" min={12} max={40} value={temp} onChange={(e) => setTemp(+e.target.value)} />
          </label>
        </div>

        {/* Outputs */}
        <div className="space-y-4">
          <div className="rounded-xl border-4 border-[#1d2b1d] bg-[#9fbf5a] p-4 font-mono text-[#16210f] shadow-[inset_0_0_20px_#00000040]" role="status" aria-live="polite" aria-label={`LCD shows ${count} students, ${status}`}>
            <p className="text-lg tracking-[0.2em]">STUDENTS: {String(count).padStart(2, "0")}</p>
            <p className="text-lg tracking-[0.2em]">{status}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Relay label="Lights" on={lights} icon="bulb" />
            <Relay label="Fan" on={fan} icon="fan" />
          </div>
          <p className="text-sm leading-relaxed text-mist">
            {!occupied
              ? "Room empty: every appliance is off, whatever the light or temperature."
              : `${count} in the room. Lights ${lights ? "on: it's dark" : "off: there's enough daylight"}. Fan ${fan ? "on: it's warm" : "off: it's cool enough"}.`}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Before/after daily energy as range bars, from the project's recorded data. */
export function EnergyChart() {
  const rows = [
    { label: "Before", lo: 9, hi: 11, color: "#5E8FC9" },
    { label: "After", lo: 3, hi: 4.5, color: "#D9803A" },
  ];
  const max = 12;
  const [hover, setHover] = useState<number | null>(null);

  return (
    <figure className="rounded-[1.75rem] border border-line bg-ink-2 p-6 md:p-10">
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-4">
          <p className="eyebrow">Result</p>
          <p className="mt-4 font-serif text-7xl leading-none md:text-8xl">≈58.6%</p>
          <p className="mt-3 text-mist">average reduction in daily classroom energy use, as recorded in the project report.</p>
        </div>
        <div className="md:col-span-8">
          <figcaption className="text-sm text-mist">Energy use per day, kWh (range)</figcaption>
          <div className="relative mt-6 space-y-6">
            {/* gridlines */}
            <div aria-hidden className="pointer-events-none absolute inset-0 left-16">
              {[0, 3, 6, 9, 12].map((t) => (
                <span key={t} className="absolute top-0 bottom-0 w-px bg-line" style={{ left: `${(t / max) * 100}%` }} />
              ))}
            </div>
            {rows.map((r, i) => (
              <div key={r.label} className="relative flex items-center gap-4">
                <span className="w-12 text-sm text-mist">{r.label}</span>
                <div className="relative h-8 flex-1">
                  <motion.div
                    role="img"
                    aria-label={`${r.label}: ${r.lo} to ${r.hi} kWh per day`}
                    tabIndex={0}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-0 h-8 origin-left rounded-[4px]"
                    style={{ left: `${(r.lo / max) * 100}%`, width: `${((r.hi - r.lo) / max) * 100}%`, background: r.color, outline: hover === i ? "2px solid var(--color-fog)" : undefined }}
                  />
                  {/* Direct label: right of the bar, or left of it when the bar ends near the edge */}
                  <span
                    className="absolute top-1/2 -translate-y-1/2 px-3 font-mono text-sm whitespace-nowrap text-fog"
                    style={r.hi / max > 0.75 ? { right: `${100 - (r.lo / max) * 100}%` } : { left: `${(r.hi / max) * 100}%` }}
                  >
                    {r.lo}–{r.hi}
                  </span>
                  {hover === i && (
                    <span className="absolute -top-9 z-10 rounded-lg border border-line-2 bg-ink px-3 py-1.5 text-xs whitespace-nowrap" style={{ left: `${(r.lo / max) * 100}%` }}>
                      {r.label}: {r.lo}–{r.hi} kWh/day
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div aria-hidden className="relative ml-16 h-4 font-mono text-xs text-dim">
              {[0, 3, 6, 9, 12].map((t) => (
                <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / max) * 100}%` }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="sr-only"><table>
            <caption>Daily classroom energy use before and after the system</caption>
            <thead><tr><th>Period</th><th>kWh per day</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.label}><td>{r.label}</td><td>{r.lo}–{r.hi}</td></tr>)}</tbody>
          </table></div>
        </div>
      </div>
    </figure>
  );
}
