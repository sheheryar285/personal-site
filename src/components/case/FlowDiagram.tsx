import { useState } from "react";
import { motion } from "motion/react";
import type { Diagram } from "../../data/projects";

type Stage = { title: string; caption?: string; items: string[] };
type Spec = { label: string; proposed?: boolean; stages: Stage[]; note?: string };

// Architecture diagrams, drawn from each project's documentation.
// Concept diagrams are marked "Proposed".
export const diagrams: Record<Diagram, Spec> = {
  nutrinest: {
    label: "System architecture",
    stages: [
      { title: "Browser", caption: "React 19 + TypeScript", items: ["Pages & components", "TanStack Query cache", "Auth & Cart context", "Zod form checks"] },
      { title: "FastAPI", caption: "HTTP / JSON · /api", items: ["Routes (no rules)", "Pydantic schemas", "Services: pricing, orders, coupons", "JWT + Argon2"] },
      { title: "PostgreSQL", caption: "SQLAlchemy 2 · Alembic", items: ["13 tables", "Variants hold price & stock", "Order snapshots", "Inventory movements"] },
    ],
  },
  "smart-classroom": {
    label: "Three-layer architecture",
    stages: [
      { title: "Input", caption: "Sensors", items: ["IR sensor · entry", "IR sensor · exit", "LDR · ambient light", "Temperature sensor"] },
      { title: "Processing", caption: "Arduino", items: ["Occupant count (≥ 0)", "Is it dark?", "Is it warm?", "Decision logic"] },
      { title: "Output", caption: "Actuators & display", items: ["Relay → lights", "Relay → fan", "LCD: count & status"] },
    ],
    note: "Powered by a battery through a buck converter for a stable supply.",
  },
  "cte-alignment": {
    label: "Alignment method",
    stages: [
      { title: "Curriculum unit", items: ["Scope & sequence", "Unit outcomes"] },
      { title: "Learning objective", items: ["What a learner can do", "At what level"] },
      { title: "Competency", items: ["CTE competency", "Mapped and justified"] },
      { title: "Evidence", items: ["Project or artifact", "Assessment"] },
      { title: "Pathway", items: ["Course progression", "Career & credentials"] },
    ],
    note: "A method diagram. No real standard codes are shown.",
  },
  "noor-foods": {
    label: "How a request travels",
    stages: [
      { title: "routers/", caption: "Which function answers?", items: ["Categories", "Products", "Orders"] },
      { title: "dependencies", caption: "Before the route runs", items: ["One session per request", "Find the row, or 404"] },
      { title: "crud.py", caption: "Every query", items: ["Transactions", "FOR UPDATE locks", "selectinload"] },
      { title: "PostgreSQL", caption: "Alembic migrations", items: ["20,000 customers", "200,000 orders"] },
    ],
  },
  "taleem-ai": {
    label: "Proposed architecture",
    proposed: true,
    stages: [
      { title: "Learner", items: ["Asks a question", "Answers a check"] },
      { title: "Retrieval", items: ["Course material", "Learner profile"] },
      { title: "LLM tutor", items: ["Grounded answer", "Next step"] },
      { title: "Misconception engine", items: ["Map wrong answer → cause", "Targeted feedback"] },
    ],
  },
  "rescue-mesh": {
    label: "Proposed architecture",
    proposed: true,
    stages: [
      { title: "Field reports", items: ["SMS / app / radio relay", "Works on weak links"] },
      { title: "AI triage", items: ["Classify need", "Extract place", "Prioritise"] },
      { title: "Shared picture", items: ["Incident map", "Resources & routes"] },
      { title: "Responders", items: ["Assign & coordinate", "Track status"] },
    ],
  },
  rag: {
    label: "Proposed pipeline",
    proposed: true,
    stages: [
      { title: "Ingest", items: ["PDF / docs", "Chunking"] },
      { title: "Embed", items: ["Embedding model", "Vector index"] },
      { title: "Retrieve", items: ["Top-k passages", "Re-ranking"] },
      { title: "Generate", items: ["Answer from passages", "Citations"] },
    ],
  },
  annotation: {
    label: "Proposed workflow",
    proposed: true,
    stages: [
      { title: "Collect", items: ["Raw images", "Label guidelines"] },
      { title: "Annotate", items: ["CVAT", "Boxes / polygons"] },
      { title: "Review", items: ["Sample QC", "Agreement checks"] },
      { title: "Version", items: ["Roboflow", "Augmentation"] },
      { title: "Train", items: ["Detector", "Evaluation"] },
    ],
  },
  analytics: {
    label: "Proposed pipeline",
    proposed: true,
    stages: [
      { title: "Questions", items: ["What decision?", "Which metrics?"] },
      { title: "Clean", items: ["pandas", "SQL"] },
      { title: "Analyse", items: ["Explore", "Model"] },
      { title: "Communicate", items: ["Dashboard", "Findings & limits"] },
    ],
  },
};

export default function FlowDiagram({ kind, accent }: { kind: Diagram; accent: string }) {
  const spec = diagrams[kind];
  const [active, setActive] = useState<number | null>(null);

  return (
    <figure className="rounded-[1.75rem] border border-line bg-ink-2 p-6 md:p-10">
      <figcaption className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow">{spec.label}</span>
        {spec.proposed && <span className="rounded-full border border-dashed border-line-2 px-3 py-1 font-mono text-[0.7rem] text-mist uppercase">Proposed · not built</span>}
      </figcaption>
      <ol className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
        {spec.stages.map((s, i) => (
          <li key={s.title} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              tabIndex={0}
              className={`h-full flex-1 rounded-2xl border bg-ink p-5 transition-colors duration-300 ${spec.proposed ? "border-dashed" : ""}`}
              style={{ borderColor: active === i ? accent : "var(--color-line-2)" }}
            >
              <p className="font-mono text-[0.7rem] text-dim">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-lg font-medium">{s.title}</p>
              {s.caption && <p className="text-xs text-dim">{s.caption}</p>}
              <ul className="mt-4 space-y-1.5">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-mist">
                    <span aria-hidden className="size-1 rounded-full" style={{ background: accent }} />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
            {i < spec.stages.length - 1 && (
              <svg aria-hidden viewBox="0 0 40 24" className="mx-auto h-6 w-10 rotate-90 shrink-0 lg:mx-0 lg:rotate-0">
                <path d="M2 12h34" stroke={accent} strokeWidth="1.5" className="flow-dash" />
                <path d="M31 7l5 5-5 5" stroke={accent} strokeWidth="1.5" fill="none" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      {spec.note && <p className="mt-6 text-sm text-dim">{spec.note}</p>}
    </figure>
  );
}
