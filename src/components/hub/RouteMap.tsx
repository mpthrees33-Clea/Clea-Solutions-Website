import w from "./work.module.css";

/** The day on a map. An open hour can grow a new stop. */
export default function RouteMap({ stop, tall }: { stop: string | null; tall?: boolean }) {
  const calder = stop === "calder";
  const atelier = stop === "atelier";
  return (
    <svg viewBox={tall ? "0 0 360 300" : "0 34 360 194"} className={w.map} role="img" aria-label="Today’s route, stop by stop">
      <path d="M-10 238C60 214 96 262 160 250S268 262 372 220V310H-10Z" className={w.river} />
      <path d="M214 34h74v52h-74z" className={w.park} />
      <g className={w.streets}>
        <path d="M-10 60H370M-10 118H370M-10 176H370M52-10V300M128-10V300M206-10V300M290-10V300" />
        <path d="M-10 214 370 92" strokeWidth="9" />
      </g>
      <path
        d={`M20 176H52V118H128V60H206V118H${calder ? "290V151L322 138L290 151V176H206" : atelier ? "290V176H248V206V176H206" : "206"}V176H128V206`}
        className={w.line}
      />
      {(calder || atelier) && <circle cx={calder ? 322 : 248} cy={calder ? 138 : 206} r="9" className={w.fresh} />}
      {[
        [52, 118, "8:30"],
        [128, 60, "10:15"],
        [206, 118, "12:00"],
        [128, 206, "3:15"],
      ].map(([x, y, t]) => (
        <g key={t} className={w.pin}>
          <circle cx={x} cy={y} r="8" />
          <text x={Number(x) + 13} y={Number(y) - 9}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}
