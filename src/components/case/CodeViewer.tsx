import { useMemo, useState } from "react";

export type CodeFile = { name: string; code: string };

// A tiny C/C++ highlighter: comments, strings, preprocessor lines, keywords, numbers.
const KEYWORDS = new Set(
  "if else for while return const struct namespace inline bool void int long unsigned static explicit true false using auto char sizeof".split(" "),
);
const TYPES = /^(u?int\d+_t|State|Thresholds|IrTrigger|LiquidCrystal_I2C)$/;

function highlight(code: string) {
  const out: { t: string; c?: string }[] = [];
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*#[^\n]*)|\b(\d+(?:\.\d+)?[UL]*)\b|\b([A-Za-z_]\w*)\b/gm;
  let last = 0;
  for (let m = re.exec(code); m; m = re.exec(code)) {
    if (m.index > last) out.push({ t: code.slice(last, m.index) });
    const [tok, com, str, pre, num, word] = m;
    if (com) out.push({ t: tok, c: "text-dim italic" });
    else if (str) out.push({ t: tok, c: "text-moss" });
    else if (pre) out.push({ t: tok, c: "text-[#c9a7f2]" });
    else if (num) out.push({ t: tok, c: "text-apricot" });
    else if (word && KEYWORDS.has(word)) out.push({ t: tok, c: "text-glacier" });
    else if (word && TYPES.test(word)) out.push({ t: tok, c: "text-[#e8c25e]" });
    else out.push({ t: tok });
    last = m.index + tok.length;
  }
  out.push({ t: code.slice(last) });
  return out;
}

export default function CodeViewer({ files, note }: { files: CodeFile[]; note?: string }) {
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const file = files[i];
  const tokens = useMemo(() => highlight(file.code), [file]);
  const lines = file.code.split("\n").length;

  const copy = async () => {
    await navigator.clipboard.writeText(file.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([file.code], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: file.name });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-ink-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div role="tablist" aria-label="Source files" className="flex gap-1">
          {files.map((f, n) => (
            <button key={f.name} role="tab" type="button" aria-selected={n === i} onClick={() => setI(n)}
              className="rounded-full px-3 py-1.5 font-mono text-xs text-mist transition-colors hover:text-fog aria-selected:bg-ink-3 aria-selected:text-fog">
              {f.name}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className="chip" onClick={copy} aria-live="polite">{copied ? "Copied ✓" : "Copy"}</button>
          <button type="button" className="chip" onClick={download}>Download</button>
        </div>
      </div>
      <div className="max-h-[34rem] overflow-auto" role="tabpanel" tabIndex={0} aria-label={file.name}>
        <pre className="flex p-5 font-mono text-[0.78rem] leading-relaxed">
          <code aria-hidden className="pr-5 text-right text-line-2 select-none">
            {Array.from({ length: lines }, (_, n) => n + 1).join("\n")}
          </code>
          <code className="text-fog">
            {tokens.map((tk, n) => (tk.c ? <span key={n} className={tk.c}>{tk.t}</span> : tk.t))}
          </code>
        </pre>
      </div>
      {note && <p className="border-t border-line px-5 py-3 text-xs text-dim">{note}</p>}
    </div>
  );
}
