import { rand } from "@/lib/deals";

/** Line of the lowest price over time against a dashed "usual price" line. Drawn on the server. */
export function PriceChart({ points, usual, unitLabel }: { points: number[]; usual: number; unitLabel: string }) {
  const W = 350, H = 120, top = 14, bottom = 16;
  const now = points[points.length - 1];
  const min = Math.min(...points) * 0.97, max = Math.max(...points, usual) * 1.02;
  const x = (i: number) => (i * W) / (points.length - 1);
  const y = (v: number) => top + ((max - v) / (max - min)) * (H - top - bottom);
  const line = points.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const lowest = now <= Math.min(...points.slice(0, -1));
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label={`Lowest price per ${unitLabel}: usually ${rand(usual)}, now ${rand(now)}`}>
        <line x1="0" x2={W} y1={y(usual)} y2={y(usual)} stroke="#D5DEE4" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        <polyline points={line} fill="none" stroke="#0D2B3E" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="legend">
        <span>6 months ago · dashed line: usual {rand(usual)}/{unitLabel}</span>
        <span style={{ color: "#0B7A6F", fontWeight: 700 }}>now {rand(now)}</span>
      </div>
      {lowest && <p className="sub" style={{ marginTop: 6 }}>Lowest price in 6 months.</p>}
    </figure>
  );
}
