import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";

// The six steps of placing an order, from NutriNest's docs/ARCHITECTURE.md.
type Lane = "Browser" | "FastAPI" | "PostgreSQL";
const lanes: Lane[] = ["Browser", "FastAPI", "PostgreSQL"];

const steps: { lane: Lane[]; title: string; text: string; code?: string }[] = [
  { lane: ["Browser", "FastAPI"], title: "Send only what the customer chose", text: "The browser posts delivery details, the payment method and an optional coupon. No items, prices or totals: the client can't set them.", code: "POST /api/orders" },
  { lane: ["FastAPI", "PostgreSQL"], title: "Read the cart from the database", text: "order_service.place_order loads the customer's cart from the database, not from the request." },
  { lane: ["FastAPI", "PostgreSQL"], title: "Lock the stock rows", text: "SELECT … FOR UPDATE, in a fixed order to avoid deadlocks, so two customers can't both buy the last pack.", code: "SELECT … FOR UPDATE" },
  { lane: ["FastAPI"], title: "Price everything on the server", text: "Every line is priced from the current variant price, coupon rules applied, delivery added (Rs 250, free from Rs 5,000), all in Decimal." },
  { lane: ["FastAPI", "PostgreSQL"], title: "One transaction, or nothing", text: "Insert the order and its items, decrement stock, write inventory movements, count the coupon use, empty the cart. If any step fails, nothing is saved.", code: "COMMIT" },
  { lane: ["Browser"], title: "Confirm", text: "The API returns the saved order; the React app clears its cached cart and shows the confirmation page." },
];

export default function OrderFlow() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  useEffect(() => {
    if (!auto || !inView) return;
    const t = setInterval(() => setI((n) => (n + 1) % steps.length), 3600);
    return () => clearInterval(t);
  }, [auto, inView]);

  const go = (n: number) => { setAuto(false); setI((n + steps.length) % steps.length); };
  const s = steps[i];

  return (
    <div ref={ref} className="rounded-[1.75rem] border border-line bg-ink-2 p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">Walkthrough · placing an order</p>
        <div className="flex items-center gap-2">
          <button type="button" className="chip" onClick={() => setAuto((a) => !a)} aria-pressed={auto}>{auto ? "Pause" : "Play"}</button>
          <button type="button" className="chip" onClick={() => go(i - 1)} aria-label="Previous step">←</button>
          <button type="button" className="chip" onClick={() => go(i + 1)} aria-label="Next step">→</button>
        </div>
      </div>

      {/* Lanes */}
      <div className="mt-8 grid grid-cols-3 gap-3" aria-hidden>
        {lanes.map((l) => {
          const on = s.lane.includes(l);
          return (
            <div key={l} className={`relative overflow-hidden rounded-2xl border p-4 text-center transition-colors duration-500 ${on ? "border-apricot/70 bg-apricot/10" : "border-line bg-ink"}`}>
              <p className={`text-sm font-medium transition-colors ${on ? "text-fog" : "text-dim"}`}>{l}</p>
              {on && <motion.span layoutId={`pulse-${l}`} className="absolute inset-x-0 bottom-0 h-0.5 bg-apricot" />}
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-12" aria-live={auto ? "off" : "polite"}>
        <ol className="flex gap-1.5 md:col-span-12">
          {steps.map((_, n) => (
            <li key={n} className="flex-1">
              <button type="button" onClick={() => go(n)} aria-label={`Step ${n + 1}: ${steps[n].title}`} aria-current={n === i ? "step" : undefined} className="block h-1.5 w-full rounded-full bg-line transition-colors aria-[current=step]:bg-apricot" />
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }} className="md:col-span-12">
            <p className="font-mono text-xs text-apricot">Step {i + 1} of {steps.length}</p>
            <h4 className="mt-2 font-serif text-3xl">{s.title}</h4>
            <p className="mt-3 max-w-2xl leading-relaxed text-mist">{s.text}</p>
            {s.code && <code className="mt-4 inline-block rounded-lg bg-ink px-3 py-1.5 font-mono text-sm text-glacier">{s.code}</code>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
