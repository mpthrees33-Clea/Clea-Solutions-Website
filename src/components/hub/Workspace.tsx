"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { BlockId, Look } from "@/data/workspaces";
import { BLOCKS, type Go } from "./blocks";
import w from "./work.module.css";

const WIDE: BlockId[] = ["goal", "bids", "drops", "scene", "stock", "swap", "handoff", "sheet"];

/** Wide blocks get their own row. The rest pair up, and a leftover one stretches. */
function spans(blocks: BlockId[]) {
  const out: number[] = [];
  let flip = false;
  for (let i = 0; i < blocks.length; i++) {
    const next = blocks[i + 1];
    if ((i === 0 || blocks[i] === "goal") && WIDE.includes(blocks[i])) out.push(12);
    else if (next && next !== "goal") {
      const small: boolean = blocks[i] === "okay" || next === "today" || (flip && blocks[i] !== "today" && next !== "okay");
      out.push(small ? 5 : 7, small ? 7 : 5);
      flip = !small;
      i++;
    } else out.push(12);
  }
  return out;
}

/** One rep's screen: the same company data, in whatever order and colors they asked for. */
export default function Workspace({ look, go, head }: { look: Look; go?: Go; head?: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);
  const before = useRef(new Map<string, DOMRect>());

  // Blocks glide from where they were to where the rep asked for them.
  useLayoutEffect(() => {
    const root = grid.current;
    if (!root) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = root.getBoundingClientRect();
    const now = new Map<string, DOMRect>();
    for (const el of Array.from(root.children) as HTMLElement[]) {
      const id = el.dataset.block ?? "";
      const at = el.getBoundingClientRect();
      const rel = new DOMRect(at.x - base.x, at.y - base.y, at.width, at.height);
      now.set(id, rel);
      if (calm || before.current.size === 0) continue;
      const was = before.current.get(id);
      if (was && Math.abs(was.x - rel.x) + Math.abs(was.y - rel.y) < 1) continue;
      el.animate(
        was
          ? [{ transform: `translate(${was.x - rel.x}px, ${was.y - rel.y}px)` }, { transform: "none" }]
          : [{ opacity: 0, transform: "scale(.95)" }, { opacity: 1, transform: "none" }],
        { duration: 560, easing: "cubic-bezier(.2,.9,.25,1)" },
      );
    }
    before.current = now;
  }, [look]);

  const span = spans(look.blocks);
  return (
    <div className={w.space} data-theme={look.theme} data-size={look.size} tabIndex={0} role="group" aria-label={look.name ? `${look.name}’s screen` : "Sales Hub"}>
      <div className={w.in}>
        {head ?? (
          <div className={w.top}>
            <h3>{look.es ? "Martes, 20 de abril" : "Tuesday, April 20"}</h3>
            {look.name && <span>{look.name}</span>}
          </div>
        )}
        <div className={w.grid} ref={grid}>
          {look.blocks.map((id, i) => {
            const Block = BLOCKS[id];
            return (
              <section key={id} data-block={id} style={{ ["--span" as string]: span[i] }}>
                <Block look={look} go={go} />
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** A phone around a workspace. */
export function Handset({ children, time = "6:55", dark, label }: { children: ReactNode; time?: string; dark?: boolean; label: string }) {
  return (
    <div className={w.handset} role="group" aria-label={label}>
      <div className={w.glass}>
        {children}
        <div className={w.status} data-dark={dark || undefined} aria-hidden="true">
          <span>{time}</span>
          <i />
          <svg viewBox="0 0 26 12" width="24">
            <rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" />
            <rect x="2" y="2" width="15" height="8" rx="1.600" fill="currentColor" />
            <path d="M23 4v4c1-.3 1.600-1 1.600-2S24 4.300 23 4Z" fill="currentColor" opacity=".5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export const isDark = (look: Look) => ["hub", "road", "night", "harbor", "red", "green", "blue", "purple", "brown"].includes(look.theme);
