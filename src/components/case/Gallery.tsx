import { useEffect, useRef, useState } from "react";

type Shot = { src: string; alt: string };

export default function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const url = (s: string) => import.meta.env.BASE_URL + s;
  const wide = shots.filter((s) => !s.src.includes("mobile"));
  const phones = shots.filter((s) => s.src.includes("mobile"));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % shots.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + shots.length) % shots.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, shots.length]);

  const Thumb = ({ s, className = "" }: { s: Shot; className?: string }) => (
    <figure className={className}>
      <button type="button" onClick={() => setOpen(shots.indexOf(s))} className="group block w-full overflow-hidden rounded-2xl border border-line bg-ink-3" aria-label={`Enlarge: ${s.alt}`}>
        <img src={url(s.src)} alt={s.alt} loading="lazy" className="w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]" />
      </button>
      <figcaption className="mt-2 text-xs leading-relaxed text-dim">{s.alt}</figcaption>
    </figure>
  );

  return (
    <>
      <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
        {wide.map((s, n) => <Thumb key={s.src} s={s} className={n === 0 ? "sm:col-span-2" : ""} />)}
      </div>
      {phones.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:w-1/2">
          {phones.map((s) => <Thumb key={s.src} s={s} />)}
        </div>
      )}
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        className="m-auto max-h-[92vh] max-w-[94vw] bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        {open !== null && (
          <figure>
            <img src={url(shots[open].src)} alt={shots[open].alt} className="max-h-[84vh] w-auto rounded-xl" />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-mist">
              <span>{shots[open].alt}</span>
              <button type="button" className="chip" onClick={() => setOpen(null)}>Close</button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
