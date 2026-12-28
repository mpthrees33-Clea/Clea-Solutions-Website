import { money } from "@/data/day";
import r from "./ruler.module.css";

/** One month on one line: invoiced, on its way, still waiting for a date, and the goal. */
export default function Ruler({
  invoiced,
  shipping,
  waiting = 0,
  goal,
  thin,
}: {
  invoiced: number;
  shipping: number;
  waiting?: number;
  goal: number;
  thin?: boolean;
}) {
  const full = Math.max(goal * 1.1, invoiced + shipping + waiting);
  const w = (n: number) => ({ width: `${(n / full) * 100}%` });
  return (
    <div
      className={r.ruler}
      data-thin={thin || undefined}
      data-made={invoiced + shipping >= goal || undefined}
      role="img"
      aria-label={`${money(invoiced)} invoiced, ${money(shipping)} shipping this month, goal ${money(goal)}`}
    >
      <i className={r.done} style={w(invoiced)} />
      <i className={r.going} style={w(shipping)} />
      {waiting > 0 && <i className={r.waiting} style={w(waiting)} />}
      <b style={{ left: `${(goal / full) * 100}%` }}>{!thin && <span>Goal {money(goal)}</span>}</b>
    </div>
  );
}
