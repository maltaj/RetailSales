import { rand } from "@/lib/deals";

/** Simple line chart drawn on the server, so it needs no JavaScript in the browser. */
export function PriceChart({ points, usual, unitLabel }: { points: number[]; usual: number; unitLabel: string }) {
  const W = 600, H = 220, pad = 10;
  const min = Math.min(...points) * 0.95, max = Math.max(...points, usual) * 1.03;
  const x = (i: number) => pad + (i * (W - 2 * pad)) / (points.length - 1);
  const y = (v: number) => pad + ((max - v) / (max - min)) * (H - 2 * pad);
  const line = points.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const now = points[points.length - 1];
  return (
    <figure className="chart">
      <figcaption>
        <span>
          <i className="key now" /> Now {rand(now)}/{unitLabel}
        </span>
        <span>
          <i className="key usual" /> Usual {rand(usual)}/{unitLabel}
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Price history: now ${rand(now)}, usually ${rand(usual)}`}>
        <path d={`${line}L${x(points.length - 1)},${H}L${pad},${H}Z`} fill="#ffd21f" opacity=".28" />
        <line x1={pad} x2={W - pad} y1={y(usual)} y2={y(usual)} stroke="currentColor" strokeDasharray="6 6" opacity=".45" vectorEffect="non-scaling-stroke" />
        <path d={line} fill="none" stroke="#1b4fa8" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="axis">
        <span>6 months ago</span>
        <span>This week</span>
      </div>
    </figure>
  );
}
