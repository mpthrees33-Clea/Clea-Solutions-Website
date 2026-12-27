"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  CANDIDATES,
  DECIDERS,
  DEFAULT_LAYOUT,
  JOB,
  PIECES,
  PLUGS,
  QUOTE_LINES,
  REQUESTS,
  VIEWS,
  type BlockId,
  type ViewId,
} from "@/data/story";
import s from "./story.module.css";

/** Choices carry through the story: approving samples in step four shows up everywhere else. */
export type StoryState = {
  piece: string | null;
  view: ViewId;
  layouts: BlockId[][];
  reply: string | null;
  decision: "open" | "approved" | "later";
  plug: string;
};

export const INITIAL_STATE: StoryState = {
  piece: null,
  view: "rep",
  layouts: [DEFAULT_LAYOUT],
  reply: null,
  decision: "open",
  plug: "clea",
};

export type StageProps = {
  state: StoryState;
  update: (patch: Partial<StoryState>) => void;
};

export const sampleCount = (state: StoryState) => JOB.samples + (state.decision === "approved" ? 2 : 0);

const samplesLine = (state: StoryState) =>
  state.decision === "approved" ? "2 delivered, 1 waiting, 2 on the way" : "2 delivered, 1 waiting";

const emailLine = (state: StoryState) =>
  state.decision === "approved" ? "Northside’s request is handled" : "Northside asked for two more samples";

/* ─── 1. Everything in one place ─── */
export function MapStage({ state, update }: StageProps) {
  const picked = PIECES.find((p) => p.id === state.piece);
  return (
    <div className={s.map}>
      <div className={s.mapBoard}>
        <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {PIECES.map((p, i) => {
            const y = 12.5 + Math.floor(i / 2) * 25;
            const x = i % 2 === 0 ? 34 : 66;
            const mid = i % 2 === 0 ? 42 : 58;
            return (
              <path
                key={p.id}
                d={`M 50 50 C ${mid} 50, ${mid} ${y}, ${x} ${y}`}
                className={state.piece === p.id ? s.wireOn : undefined}
              />
            );
          })}
        </svg>
        <div className={s.hub}>
          <span>{JOB.name}</span>
        </div>
        {PIECES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={s.piece}
            aria-pressed={state.piece === p.id}
            style={{ gridColumn: i % 2 === 0 ? 1 : 3, gridRow: Math.floor(i / 2) + 1 }}
            onClick={() => update({ piece: state.piece === p.id ? null : p.id })}
          >
            <span className={s.pieceLabel}>{p.label}</span>
            <span className={s.pieceValue}>{p.id === "samples" ? samplesLine(state) : p.value}</span>
          </button>
        ))}
      </div>
      <p className={s.line} aria-live="polite">
        {picked ? (
          <>
            <strong>{picked.label}.</strong> {picked.home} Here it’s on the job.
          </>
        ) : (
          "Tap any piece to see where it’s usually kept."
        )}
      </p>
    </div>
  );
}

/* ─── 2. Three people, three views ─── */
export function ViewsStage({ state, update }: StageProps) {
  return (
    <div className={s.fill}>
      <div className={s.segment} role="group" aria-label="Choose whose screen to see">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" aria-pressed={state.view === v.id} onClick={() => update({ view: v.id })}>
            {v.label}
          </button>
        ))}
      </div>
      <div className={s.viewBody} key={state.view}>
        {state.view === "rep" && (
          <div className={s.repView}>
            <Card title="Thursday, 10:00" big>
              Site walk with Harlan Build Co.
            </Card>
            <Card title="Samples">{samplesLine(state)}</Card>
            <Card title="Email">{emailLine(state)}</Card>
            <Card title="Quote">
              {JOB.quote}, quiet for {JOB.quietDays} days
            </Card>
          </div>
        )}
        {state.view === "inside" && (
          <div>
            <table className={s.quote}>
              <caption>Quote for Northside Flooring</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {QUOTE_LINES.map((l) => (
                  <tr key={l.item}>
                    <td>{l.item}</td>
                    <td>{l.qty}</td>
                    <td>{l.total}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2}>Sent {JOB.quietDays} days ago</td>
                  <td>{JOB.quote}</td>
                </tr>
              </tfoot>
            </table>
            <Card title="Stock">15,100 sq ft on hand. The job needs 14,200.</Card>
          </div>
        )}
        {state.view === "manager" && (
          <div>
            <div className={s.figures}>
              <div>
                <b>{JOB.quote}</b>
                <span>quoted</span>
              </div>
              <div>
                <b>{JOB.quietDays} days</b>
                <span>without a reply</span>
              </div>
              <div>
                <b>{sampleCount(state)}</b>
                <span>samples</span>
              </div>
            </div>
            <ol className={s.track} aria-label="Where the job stands">
              <li data-done>Specified</li>
              <li data-done>Sampled</li>
              <li data-now aria-current="step">
                Quoted
              </li>
              <li>Ordered</li>
            </ol>
            <Card title="Worth a call">
              Northside is waiting on samples, and Jordan is on site Thursday.
            </Card>
          </div>
        )}
      </div>
      <p className={s.line}>
        One job underneath, so it’s {JOB.quote} and {JOB.quietDays} days on every screen.
      </p>
    </div>
  );
}

/* ─── 3. Ask for the screen you want ─── */
export function AskStage({ state, update }: StageProps) {
  const layout = state.layouts[state.layouts.length - 1];
  const list = useRef<HTMLDivElement>(null);
  const tops = useRef(new Map<string, number>());
  const key = layout.join();

  // Slide cards from where they were to where they are now.
  useLayoutEffect(() => {
    const root = list.current;
    if (!root) return;
    const before = tops.current;
    const after = new Map<string, number>();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(root.children) as HTMLElement[];
    cards.forEach((el) => after.set(el.dataset.block ?? "", el.offsetTop));
    if (before.size > 0 && !still) {
      cards.forEach((el) => {
        const was = before.get(el.dataset.block ?? "");
        const now = el.offsetTop;
        if (was === undefined) {
          el.animate([{ opacity: 0, transform: "scale(.98)" }, { opacity: 1, transform: "none" }], {
            duration: 320,
            easing: "ease-out",
          });
        } else if (was !== now) {
          el.animate([{ transform: `translateY(${was - now}px)` }, { transform: "none" }], {
            duration: 460,
            easing: "cubic-bezier(.22,1,.36,1)",
          });
        }
      });
    }
    tops.current = after;
  }, [key]);

  const blocks: Record<BlockId, { title: string; body: string }> = {
    visit: { title: "Thursday, 10:00", body: "Site walk with Harlan Build Co." },
    samples: { title: "Samples", body: samplesLine(state) },
    email: { title: "Email", body: emailLine(state) },
    quote: { title: "Quote", body: `${JOB.quote}, quiet for ${JOB.quietDays} days` },
    specs: { title: "Spec sheet", body: "Harbor Grey 24×24, slip rating and care" },
    talk: { title: "Hold to talk", body: "" },
  };

  const ask = (i: number) => {
    const next = REQUESTS[i];
    update({
      layouts: next.layout.join() === key ? state.layouts : [...state.layouts, next.layout],
      reply: next.reply,
    });
  };

  return (
    <div className={s.ask}>
      <div>
        <div className={s.asks}>
          {REQUESTS.map((r, i) => (
            <button key={r.ask} type="button" aria-pressed={r.layout.join() === key} onClick={() => ask(i)}>
              “{r.ask}”
            </button>
          ))}
          <button
            type="button"
            className={s.quiet}
            disabled={state.layouts.length < 2}
            onClick={() => update({ layouts: state.layouts.slice(0, -1), reply: "Back to how you had it." })}
          >
            Undo
          </button>
        </div>
        <p className={s.reply} aria-live="polite">
          {state.reply ?? "Pick one and watch the screen."}
        </p>
      </div>
      <div className={s.phone}>
        <div ref={list} className={s.phoneList}>
          {layout.map((id) => (
            <div key={id} data-block={id} className={id === "talk" ? s.talk : s.card}>
              <h4>{blocks[id].title}</h4>
              {blocks[id].body && <p>{blocks[id].body}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 4. It does the legwork, a person decides ─── */
export function DecideStage({ state, update }: StageProps) {
  return (
    <div className={s.fill}>
      <blockquote className={s.mail}>
        <span>Northside Flooring, this morning</span>
        “Can we get two more of the grey terrazzo before Thursday?”
      </blockquote>
      <ul className={s.found}>
        {CANDIDATES.map((c) => (
          <li key={c.name} data-pick={c.pick || undefined}>
            <span className={s.mark} aria-hidden="true">
              {c.pick ? "✓" : ""}
            </span>
            <span>
              <b>{c.name}</b>
              <span>{c.why}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className={s.decide} aria-live="polite">
        {state.decision === "approved" ? (
          <>
            <p>
              <b>On the way.</b> Two samples to Northside, arriving Wednesday. Approved by you, and kept with the job.
            </p>
            <button type="button" className={s.quiet} onClick={() => update({ decision: "open" })}>
              Start over
            </button>
          </>
        ) : (
          <>
            <p>
              {state.decision === "later" ? (
                <>
                  <b>Nothing was sent.</b> It’ll be here when you’re ready.
                </>
              ) : (
                <>
                  <b>Send two to Northside?</b> They’d arrive Wednesday.
                </>
              )}
            </p>
            <div className={s.buttons}>
              <button type="button" className={s.go} onClick={() => update({ decision: "approved" })}>
                Approve
              </button>
              {state.decision === "open" && (
                <button type="button" className={s.quiet} onClick={() => update({ decision: "later" })}>
                  Not now
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <dl className={s.deciders}>
        {DECIDERS.map((d) => (
          <div key={d.what}>
            <dt>{d.what}</dt>
            <dd>{d.who}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ─── 5. Whatever comes next plugs in ─── */
export function PlugStage({ state, update }: StageProps) {
  const at = Math.max(0, PLUGS.findIndex((p) => p.id === state.plug));
  return (
    <div className={s.fill}>
      <div className={s.plugs} role="group" aria-label="Choose where the question is asked">
        {PLUGS.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === state.plug} onClick={() => update({ plug: p.id })}>
            {p.label}
          </button>
        ))}
      </div>
      <svg className={s.cords} viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
        {PLUGS.map((p, i) => (
          <path
            key={p.id}
            d={`M ${50 + i * 100} 0 C ${50 + i * 100} 34, 200 22, 200 56`}
            className={i === at ? s.wireOn : undefined}
          />
        ))}
      </svg>
      <div className={s.answer}>
        <p className={s.from} aria-live="polite">
          {PLUGS[at].from}
        </p>
        <p className={s.question}>“Where does Lakeview Library stand?”</p>
        <p>
          Quoted at {JOB.quote}, and it’s been quiet for {JOB.quietDays} days.{" "}
          {state.decision === "approved"
            ? "Two more samples reach Northside on Wednesday, the day before your site walk."
            : "Northside asked for two more samples this morning, and you’re on site Thursday."}
        </p>
      </div>
      <p className={s.line}>Signed in as Jordan, outside rep. The same access, wherever the question comes from.</p>
    </div>
  );
}

function Card({ title, children, big }: { title: string; children: React.ReactNode; big?: boolean }) {
  return (
    <div className={big ? `${s.card} ${s.cardBig}` : s.card}>
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}

export const STAGES = [MapStage, ViewsStage, AskStage, DecideStage, PlugStage];

export function useStory() {
  const [state, setState] = useState<StoryState>(INITIAL_STATE);
  const update = (patch: Partial<StoryState>) => setState((prev) => ({ ...prev, ...patch }));
  return { state, update };
}
