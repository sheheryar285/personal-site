// Small generative SVG motifs, one per project, drawn from what the project does.
// They are illustrations, not screenshots.

type Props = { slug: string; accent: string; className?: string };

export default function ProjectArt({ slug, accent, className = "" }: Props) {
  const c = accent;
  const common = { className: `h-full w-full ${className}`, viewBox: "0 0 400 240", fill: "none", "aria-hidden": true } as const;

  switch (slug) {
    case "nutrinest": // browser → api → database, with orders flowing
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${40 + i * 120} ${70 + (i % 2) * 20})`}>
              <rect width="90" height="90" rx="14" stroke={c} strokeOpacity={0.5 + i * 0.15} />
              {i === 0 && [0, 1, 2].map((r) => <rect key={r} x="14" y={16 + r * 22} width={62 - r * 12} height="10" rx="5" fill={c} fillOpacity={0.25 + r * 0.15} />)}
              {i === 1 && <path d="M20 45h50M45 20v50" stroke={c} strokeOpacity="0.7" />}
              {i === 2 && [0, 1, 2].map((r) => <ellipse key={r} cx="45" cy={28 + r * 18} rx="26" ry="7" stroke={c} strokeOpacity="0.7" />)}
            </g>
          ))}
          <path d="M130 115h30M250 115h30" stroke={c} strokeWidth="1.5" className="flow-dash" />
        </svg>
      );
    case "smart-classroom": // a room with a sensor beam and switching relays
      return (
        <svg {...common}>
          <rect x="70" y="40" width="260" height="160" rx="10" stroke={c} strokeOpacity="0.4" />
          <path d="M70 140h-30M330 140h30" stroke={c} strokeOpacity="0.3" />
          <circle cx="200" cy="80" r="16" stroke={c} />
          {[26, 38, 50].map((r) => <circle key={r} cx="200" cy="80" r={r} stroke={c} strokeOpacity={0.5 - r / 140} />)}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={110 + i * 50} y="150" width="30" height="20" rx="4" fill={c} fillOpacity={i < 2 ? 0.55 : 0.12} />)}
          <path d="M70 120v40" stroke={c} strokeWidth="3" strokeLinecap="round" />
          <path d="M60 130h20" stroke={c} strokeOpacity="0.6" className="flow-dash" />
        </svg>
      );
    case "cte-alignment": // two columns mapped by curves
      return (
        <svg {...common}>
          {[0, 1, 2, 3, 4].map((i) => <rect key={"l" + i} x="60" y={30 + i * 38} width="90" height="22" rx="11" stroke={c} strokeOpacity="0.6" />)}
          {[0, 1, 2, 3].map((i) => <rect key={"r" + i} x="250" y={45 + i * 42} width="90" height="22" rx="11" fill={c} fillOpacity="0.18" stroke={c} />)}
          {[[0, 0], [1, 0], [1, 2], [2, 1], [3, 2], [4, 3]].map(([a, b], i) => (
            <path key={i} d={`M150 ${41 + a * 38} C200 ${41 + a * 38} 200 ${56 + b * 42} 250 ${56 + b * 42}`} stroke={c} strokeOpacity="0.55" />
          ))}
        </svg>
      );
    case "yti-curriculum": // four ascending steps, grades 9–12
      return (
        <svg {...common}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={60 + i * 75} y={170 - i * 35} width="65" height={30 + i * 35} rx="8" fill={c} fillOpacity={0.12 + i * 0.14} stroke={c} strokeOpacity="0.6" />
              <text x={92 + i * 75} y={160 - i * 35} textAnchor="middle" fill={c} fontSize="14" fontFamily="Geist Mono, monospace">{9 + i}</text>
            </g>
          ))}
          <path d="M70 140 C150 120 220 70 340 40" stroke={c} strokeOpacity="0.5" className="flow-dash" />
        </svg>
      );
    default: {
      // Generic: a small node graph seeded by the slug
      const seed = [...slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
      const nodes = Array.from({ length: 9 }, (_, i) => ({
        x: 60 + ((seed * (i + 3) * 37) % 280),
        y: 40 + ((seed * (i + 7) * 53) % 160),
      }));
      return (
        <svg {...common}>
          {nodes.map((a, i) => nodes.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 130).map((b, j) => (
            <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={c} strokeOpacity="0.3" />
          )))}
          {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 6 : 3.5} fill={c} fillOpacity={i % 3 === 0 ? 0.8 : 0.45} />)}
        </svg>
      );
    }
  }
}
