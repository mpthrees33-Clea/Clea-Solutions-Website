"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { JOBS, MONTH, PEOPLE, SAMPLES, TEAM, money } from "@/data/day";
import { tell } from "@/data/tell";
import { BASE, DANA, DANA_ASKED, FORKS, nameOf, type Look } from "@/data/workspaces";
import Ruler from "./Ruler";
import { ALL_MINUTES, hm, useDay } from "./store";
import s from "./story.module.css";
import v from "./views.module.css";
import w from "./work.module.css";
import Workspace, { Handset, isDark } from "./Workspace";

/** A working panel in Dana's colors. */
export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className={s.panel}>
      <div className={w.space} data-theme="plum">
        <div className={v.view}>{children}</div>
      </div>
    </div>
  );
}

/** The same thing on her phone. */
export function PhonePanel({ children, time, label }: { children: ReactNode; time: string; label: string }) {
  return (
    <div className={s.phone}>
      <Handset time={time} label={label}>
        <div className={w.space} data-theme="plum">
          <div className={`${v.view} ${v.phoneView}`}>{children}</div>
        </div>
      </Handset>
    </div>
  );
}

/* ── Dana makes it hers ── */
export function MakeItHers() {
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Plays once when it comes into view, and stops as soon as somebody clicks.
  useEffect(() => {
    const el = box.current;
    if (!el || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let first = 0;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        const next = () => setStep((n) => (n < DANA_ASKED.length ? n + 1 : n));
        timer = window.setInterval(next, 2300);
        first = window.setTimeout(next, 900);
      },
      { threshold: 0.45 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      window.clearInterval(timer);
      window.clearTimeout(first);
    };
  }, [touched]);

  // Bring whatever she just asked for into view inside the little screen.
  useEffect(() => {
    const win = box.current?.querySelector<HTMLElement>("[data-theme]");
    if (!win) return;
    const block = win.querySelector<HTMLElement>(`[data-block="${["", "goal", "okay", "lunch", "people", ""][step]}"]`);
    const top = block ? block.getBoundingClientRect().top - win.getBoundingClientRect().top + win.scrollTop : 0;
    const fits = block ? top + block.offsetHeight <= win.clientHeight : true;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    win.scrollTo({ top: fits ? 0 : top - 16, behavior: calm ? "instant" : "smooth" });
  }, [step]);

  const pick = (n: number) => {
    setTouched(true);
    setStep(n);
  };
  const look = step === 0 ? BASE : DANA_ASKED[step - 1].look;

  return (
    <div className={s.hers}>
      <div className={s.hersText}>
        <div>
          <h2>Dana changed it by asking.</h2>
          <p>Out of the box, everybody gets the same Sales Hub. She typed five things.</p>
        </div>
        <ol className={s.asked}>
          {DANA_ASKED.map((a, i) => (
            <li key={a.said}>
              <button type="button" aria-pressed={step === i + 1} data-done={step > i || undefined} onClick={() => pick(i + 1)}>
                “{a.said}”
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className={s.again} onClick={() => pick(0)}>
          Put it back the way it came
        </button>
      </div>
      <div className={s.hersBox} ref={box}>
        <div className={s.hersWin}>
          <Workspace look={look} />
        </div>
      </div>
    </div>
  );
}

/* ── The month, following along ── */
export function Bar() {
  const { sum } = useDay();
  const over = sum.lands - MONTH.goal;
  return (
    <div className={s.bar} data-good={over >= 0 || undefined}>
      <div>
        <p>
          <span>April</span> <b>{over >= 0 ? `${money(over)} over goal` : `${money(-over)} short`}</b>
        </p>
        <div className={s.barRule}>
          <Ruler thin invoiced={MONTH.invoiced} shipping={sum.shipping} waiting={sum.waiting} goal={MONTH.goal} />
        </div>
        <p>
          <span>Paperwork left</span> <b>{sum.minutes ? hm(sum.minutes) : "None"}</b>
        </p>
      </div>
    </div>
  );
}

/* ── End of the day ── */
export function Recap() {
  const { d, sum, finish, startOver } = useDay();
  const added = JOBS.filter((j) => d.jobs[j.id] === "added").length;
  const over = sum.lands - MONTH.goal;
  const visits = PEOPLE.filter((p) => d.booked[p.id]).length + (d.stop ? 1 : 0);
  const done = sum.minutes === 0;
  return (
    <div className={s.recap}>
      <span className={s.time}>5:20 PM</span>
      <h2 aria-live="polite">
        {done
          ? `Dana’s home. You did her paperwork in ${d.taps} ${d.taps === 1 ? "tap" : "taps"}.`
          : d.taps
            ? `Dana’s home. There’s ${hm(sum.minutes)} of paperwork left.`
            : `Dana’s home, with ${hm(sum.minutes)} of paperwork waiting.`}
      </h2>
      <dl>
        <div>
          <dt>April lands at</dt>
          <dd>{money(sum.lands)}</dd>
          <dd>{over >= 0 ? `${money(over)} over goal` : `${money(-over)} short of goal`}</dd>
        </div>
        <div>
          <dt>New jobs in the ERP</dt>
          <dd>{added}</dd>
          <dd>{added ? `${money(sum.addedValue)} nobody was tracking` : "Four are still in her email"}</dd>
        </div>
        <div>
          <dt>Samples on their way</dt>
          <dd>{d.samples.length + (d.filed ? 1 : 0)}</dd>
          <dd>{d.samples.length === SAMPLES.length ? "Every one from her email" : `${SAMPLES.length - d.samples.length} still in her email`}</dd>
        </div>
        <div>
          <dt>Visits added</dt>
          <dd>{visits}</dd>
          <dd>{visits ? "On days that were empty this morning" : "The summer’s still open"}</dd>
        </div>
      </dl>
      {done ? (
        <p>
          By hand, we’d guess {hm(ALL_MINUTES)}. That’s a customer she could’ve seen, or dinner.{" "}
          <button type="button" className={s.again} onClick={startOver}>
            Start the day over
          </button>
        </p>
      ) : (
        <button type="button" className={s.primary} onClick={finish}>
          Finish it for her
        </button>
      )}
    </div>
  );
}

/* ── Four reps, four phones ── */
const FOUR = ["dana", "ray", "theo", "joel"].map((id) => FORKS.find((f) => f.id === id)!);
export function FourPhones() {
  return (
    <div className={s.four}>
      {FOUR.map((f) => (
        <figure key={f.id}>
          <Handset dark={isDark(f.look)} label={`${f.look.name}’s phone`}>
            <Workspace look={f.look} />
          </Handset>
          <figcaption>
            <b>{f.look.name}</b>
            <span>{f.sells}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── The family tree ── */
const depth = (id: string): number => {
  const from = FORKS.find((x) => x.id === id)?.from;
  return from ? depth(from) + 1 : 0;
};
export function Tree() {
  const [open, setOpen] = useState("ray");
  const [grown, setGrown] = useState(false);
  const tree = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tree.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setGrown(true), { threshold: 0.3 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  const f = FORKS.find((x) => x.id === open) ?? FORKS[0];
  const line = new Set<string>();
  for (let at: string | null = open; at; at = FORKS.find((x) => x.id === at)?.from ?? null) line.add(at);

  return (
    <div className={s.family}>
      <div className={s.tree} ref={tree} data-grown={grown || undefined}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {FORKS.filter((x) => x.from).map((x) => {
            const a = FORKS.find((y) => y.id === x.from) ?? x;
            const mid = (a.y + x.y) / 2;
            return (
              <path
                key={x.id}
                d={`M${a.x} ${a.y} C${a.x} ${mid} ${x.x} ${mid} ${x.x} ${x.y}`}
                style={{ ["--d" as string]: depth(x.id) }}
                data-on={line.has(x.id) || undefined}
              />
            );
          })}
        </svg>
        {FORKS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={open === x.id}
            data-root={!x.from || undefined}
            style={{ left: `${x.x}%`, top: `${x.y}%`, ["--d" as string]: depth(x.id) }}
            onClick={() => setOpen(x.id)}
          >
            {x.look.name}
          </button>
        ))}
      </div>
      <div className={s.fork}>
        <div className={s.forkSays} aria-live="polite">
          <h3>{f.built}</h3>
          <p>
            {f.from ? `Copied from ${nameOf(f.from)}. ` : "Built on Sales Hub. "}
            {f.why}
          </p>
        </div>
        <div className={s.forkWin} key={f.id}>
          <Workspace look={f.look} />
        </div>
      </div>
    </div>
  );
}

/* ── The visitor's own copy ── */
const TRY = ["Bids first", "I drive all day", "I can’t see it without my glasses", "Lose the lunch and learns", "Make it orange", "Like Joel’s"];
export function Yours() {
  const [history, setHistory] = useState<Look[]>([{ ...DANA, name: "You" }]);
  const [reply, setReply] = useState("");
  const [text, setText] = useState("");
  const look = history[history.length - 1];

  const say = (words: string) => {
    if (!words.trim()) return;
    const r = tell(look, words);
    if (r.understood) setHistory((x) => [...x.slice(-20), r.look]);
    setReply(r.reply);
    setText("");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    say(text);
    // On a phone, put the keyboard away so the change is visible.
    if (window.matchMedia("(pointer: coarse)").matches) (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <div className={s.yours}>
      <div className={s.yoursText}>
        <h2>Here’s your copy. Change it.</h2>
        <p>You’re holding Dana’s. Say what you’d want, the way you’d say it.</p>
        <form className={s.ask} onSubmit={submit}>
          <label htmlFor="tell" className={s.hidden}>
            Say what you’d change
          </label>
          <input id="tell" value={text} maxLength={200} autoComplete="off" placeholder="Put my bids first" onChange={(e) => setText(e.target.value)} />
          <button type="submit">Change it</button>
        </form>
        <div className={s.tries}>
          {TRY.map((t) => (
            <button key={t} type="button" onClick={() => say(t)}>
              {t}
            </button>
          ))}
        </div>
        <p className={s.reply} aria-live="polite">
          {reply}
          {history.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setHistory((x) => x.slice(0, -1));
                setReply("Back the way it was.");
              }}
            >
              Undo
            </button>
          )}
        </p>
      </div>
      <div className={s.yoursPhone}>
        <Handset time="7:15" dark={isDark(look)} label="Your copy">
          <Workspace look={look} />
        </Handset>
      </div>
    </div>
  );
}

/* ── What the owner sees ── */
export function Team() {
  const { sum, d } = useDay();
  const rows = TEAM.map((t) =>
    t.id === "dana"
      ? { ...t, shipping: sum.shipping, open: sum.openCount, days: t.days - Object.values(d.booked).filter((x) => x === "yes").length }
      : t,
  );
  const found = TEAM.reduce((n, t) => n + t.found, 0);
  const value = TEAM.reduce((n, t) => n + t.foundValue, 0);
  return (
    <div className={s.team}>
      <table>
        <thead>
          <tr>
            <th scope="col">Rep</th>
            <th scope="col">April, against goal</th>
            <th scope="col">Lands at</th>
            <th scope="col">Open jobs</th>
            <th scope="col">Weren’t in the ERP</th>
            <th scope="col">Empty days</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <th scope="row">
                {t.who}
                <small>{t.where}</small>
              </th>
              <td>
                <Ruler thin invoiced={t.invoiced} shipping={t.shipping} goal={t.goal} />
              </td>
              <td data-good={t.invoiced + t.shipping >= t.goal || undefined}>
                {money(t.invoiced + t.shipping)}
                <small>Goal {money(t.goal)}</small>
              </td>
              <td data-label="open jobs">{t.open}</td>
              <td data-label="weren’t in the ERP">
                {t.found}
                <small>{money(t.foundValue)}</small>
              </td>
              <td data-label="empty days">{t.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <b>{found} jobs</b> your ERP would’ve missed in one month. <b>{money(value)}.</b>
      </p>
    </div>
  );
}

/* ── The owner's own numbers ── */
export function Hours() {
  const [reps, setReps] = useState(8);
  const [hours, setHours] = useState(15);
  const week = reps * hours;
  const people = week / 40;
  return (
    <div className={s.calc}>
      <div>
        <h2>How much of your sales team is sitting down?</h2>
        <div className={s.sliders}>
          <Slide label="Outside reps" show={String(reps)} value={reps} min={1} max={80} on={setReps} />
          <Slide label="Hours a week each one spends on paperwork" show={String(hours)} value={hours} min={2} max={30} on={setHours} />
        </div>
        <p>
          We started you at 15.{" "}
          <a href="https://www.paceproductivity.com/single-post/2017/02/09/how-sales-reps-spend-their-time" target="_blank" rel="noopener noreferrer">
            A Pace Productivity time study
          </a>{" "}
          of outside reps found 10.5 hours a week on administration and 5.2 on order processing.
        </p>
      </div>
      <output>
        <b>{people < 10 ? Number(people.toFixed(1)) : Math.round(people)}</b>
        <span>{people === 1 ? "rep who never leaves the building" : "reps who never leave the building"}</span>
        <p>
          That’s {week.toLocaleString("en-US")} hours a week. Get half of it back, and it’s {Math.round(week / 2).toLocaleString("en-US")} more hours in front of
          customers.
        </p>
      </output>
    </div>
  );
}
function Slide(p: { label: string; value: number; show: string; min: number; max: number; on: (n: number) => void }) {
  return (
    <label>
      <span>
        {p.label} <b>{p.show}</b>
      </span>
      <input type="range" min={p.min} max={p.max} value={p.value} aria-valuetext={p.show} onChange={(e) => p.on(Number(e.target.value))} />
    </label>
  );
}
