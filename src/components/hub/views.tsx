"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  FILED, FOLLOWUPS, JOBS, KINDS, MONTH, NEARBY, NOTE, OPEN_DAYS, PAST, PEOPLE, PRODUCTS, SAMPLES, STOPS, STUCK,
  dayAt, money, product, short, type Kind, type ProductId,
} from "@/data/day";
import { Heat } from "./blocks";
import RouteMap from "./RouteMap";
import Ruler from "./Ruler";
import { useDay } from "./store";
import v from "./views.module.css";

const Swatch = ({ id }: { id: ProductId }) => (
  <span className={v.swatch}>
    <Image src={`/rooms/chip-${id}.webp`} alt="" fill sizes="80px" />
  </span>
);

/** Text with the parts it was read from marked. */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/[[\]]/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </>
  );
}

/* ── The month ── */
export function Month() {
  const { d, sum, ask } = useDay();
  const over = sum.lands - MONTH.goal;
  return (
    <div className={v.month}>
      <div className={v.sum}>
        <p>
          <strong>{money(MONTH.invoiced)}</strong> invoiced
        </p>
        <p aria-live="polite" data-good={over >= 0 || undefined}>
          {over >= 0 ? `Lands at ${money(sum.lands)}. That’s ${money(over)} over.` : `Lands at ${money(sum.lands)}. That’s ${money(-over)} short.`}
        </p>
      </div>
      <Ruler invoiced={MONTH.invoiced} shipping={sum.shipping} waiting={sum.waiting} goal={MONTH.goal} />
      <ul className={v.key}>
        <li>Invoiced</li>
        <li>Ships by the 30th</li>
        <li>In the warehouse, no date</li>
      </ul>
      <div className={v.two}>
        <div>
          <h3>{sum.waiting ? `${money(sum.waiting)} is sold and sitting` : "Everything has a delivery date"}</h3>
          <ul className={v.stuck}>
            {STUCK.map((s) => (
              <li key={s.id} data-s={d.ship[s.id]}>
                <span>
                  <b>{s.job}</b>
                  <small>{d.ship[s.id] === "set" ? `${s.who} said yes.` : s.why}</small>
                </span>
                <b>{money(s.amount)}</b>
                <button type="button" disabled={!!d.ship[s.id]} onClick={() => ask(s.id)}>
                  {d.ship[s.id] === "set" ? s.day : d.ship[s.id] ? "Asking…" : `Text ${s.who.split(" ")[0]}`}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>This year</h3>
          <div className={v.bars}>
            {[...PAST, { m: "Apr", goal: MONTH.goal, done: sum.lands }].map((m) => (
              <div key={m.m} data-hit={m.done >= m.goal || undefined}>
                <i style={{ height: `${(m.done / 210000) * 100}%` }}>
                  <span>{Math.round(m.done / 1000)}</span>
                </i>
                <u style={{ bottom: `${(m.goal / 210000) * 100}%` }} />
                <b>{m.m}</b>
              </div>
            ))}
          </div>
          <p className={v.quiet}>Thousands invoiced. The line is the goal.</p>
        </div>
      </div>
    </div>
  );
}

/* ── Sample orders, read out of email ── */
export function Samples() {
  const { d, place, pickGrey } = useDay();
  const ready = SAMPLES.filter((s) => !d.samples.includes(s.id) && (!s.choose || d.grey));
  const left = SAMPLES.length - d.samples.length;
  return (
    <div>
      <div className={v.head}>
        <h3>{left ? `${left} sample ${left === 1 ? "order" : "orders"} in your email` : "All four are in the ERP"}</h3>
        {left > 0 && (
          <button type="button" className={v.go} disabled={ready.length === 0} onClick={() => place(ready.map((s) => s.id))}>
            {ready.length === left ? `Place all ${left}` : ready.length ? `Place the ${ready.length} that are ready` : "Pick a grey first"}
          </button>
        )}
      </div>
      <ul className={v.samples}>
        {SAMPLES.map((s) => {
          const done = d.samples.includes(s.id);
          const lines = s.choose ? (d.grey ? [{ p: d.grey, size: "12x12", qty: 1 }] : []) : s.lines;
          return (
            <li key={s.id} data-done={done || undefined}>
              <div className={v.mail}>
                <p>
                  <b>{s.from}</b> <small>{s.firm}, {s.at}</small>
                </p>
                <blockquote>
                  <Marked text={s.said} />
                </blockquote>
              </div>
              <div className={v.order}>
                {lines.map((l) => (
                  <p key={l.p} className={v.line}>
                    <Swatch id={l.p} />
                    <span>
                      <b>{product(l.p).name}</b>
                      <small>
                        {l.size}, {l.qty} {l.qty === 1 ? "piece" : "pieces"}
                      </small>
                    </span>
                  </p>
                ))}
                {s.choose && !done && (
                  <div className={v.choose}>
                    {!d.grey && <p>She’s seen two greys. Which one?</p>}
                    {s.choose.map((c) => (
                      <button key={c.p} type="button" aria-pressed={d.grey === c.p} onClick={() => pickGrey(c.p)}>
                        <Swatch id={c.p} />
                        <span>
                          <b>{product(c.p).name}</b>
                          <small>{c.why}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                <p className={v.quiet}>{done ? `In the ERP as ${s.id}.` : s.to}</p>
              </div>
              {done ? (
                <span className={v.ok}>Placed</span>
              ) : (
                <button type="button" disabled={!!s.choose && !d.grey} onClick={() => place([s.id])}>
                  Place it
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Jobs the ERP doesn't know about ── */
export function Jobs() {
  const { d, sum, job } = useDay();
  const left = JOBS.filter((j) => !d.jobs[j.id]);
  return (
    <div>
      <div className={v.head}>
        <h3>{left.length ? `You’ve been asked to quote ${left.length} ${left.length === 1 ? "job that isn’t" : "jobs that aren’t"} in the ERP` : "The ERP has all of them now"}</h3>
        {left.length > 0 && (
          <button type="button" className={v.go} onClick={() => job(left.map((j) => j.id), "added")}>
            {left.length === 1 ? "Add it" : `Add all ${left.length}`}
          </button>
        )}
      </div>
      <ul className={v.jobs}>
        {JOBS.map((j) => (
          <li key={j.id} data-s={d.jobs[j.id]}>
            <span>
              <b>{j.job}</b>
              <small>{j.asked}</small>
            </span>
            <span>{j.who}</span>
            <span>
              {j.feet.toLocaleString("en-US")} sq ft
              <small>Bids {j.bid}</small>
            </span>
            <b>{money(j.value)}</b>
            {d.jobs[j.id] ? (
              <span className={v.ok}>{d.jobs[j.id] === "added" ? "Added" : "Skipped"}</span>
            ) : (
              <span className={v.pair}>
                <button type="button" onClick={() => job([j.id], "added")}>Add</button>
                <button type="button" data-plain onClick={() => job([j.id], "skipped")}>Not a job</button>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className={v.total} aria-live="polite">
        <b>{sum.openCount}</b> open jobs worth <b>{short(sum.openValue)}</b>
        {sum.addedValue > 0 && <em>{money(sum.addedValue)} of that was sitting in an inbox.</em>}
      </p>
    </div>
  );
}

/* ── Ten seconds in the car ── */
export function CarNote() {
  const { d, file, warn } = useDay();
  return (
    <div className={v.note} data-new={!d.filed || undefined}>
      <h3>Stateline Library, 9:10</h3>
      <p className={v.quiet}>How’d it go?</p>
      <div className={v.wave} aria-hidden="true">
        {[5, 9, 14, 8, 18, 24, 13, 20, 28, 16, 10, 22, 26, 15, 9, 19, 25, 12, 17, 23, 11, 7, 14, 8, 5].map((h, i) => (
          <i key={i} style={{ height: h }} />
        ))}
        <span>0:11</span>
      </div>
      <blockquote>“{NOTE}”</blockquote>
      {!d.filed ? (
        <button type="button" className={v.go} onClick={file}>
          File it
        </button>
      ) : (
        <>
          <ul className={v.filed}>
            {FILED.map((f, i) => (
              <li key={f.what} style={{ ["--i" as string]: i }}>
                <b>{f.what}</b>
                <small>{f.detail}</small>
              </li>
            ))}
          </ul>
          <div className={v.warn}>
            {d.warned ? (
              <>
                <b>Sent to Lauren.</b>
                <p>“Heads-up, budget’s come up on Stateline. I can get Spruce there with a thinner border. Talk at noon?”</p>
              </>
            ) : (
              <>
                <b>Lauren picked Spruce. She doesn’t know about the budget yet.</b>
                <button type="button" onClick={warn}>
                  Tell her before the contractor does
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ── The deck, and the question somebody always asks ── */
const PAGES = ["library-harbor", "library-harbor", "library-oat", "library-juniper"] as const;
const ASKS = [
  { q: "Is it slippery?", a: "0.52 wet. Level floors that get wet need 0.42.", from: "Spruce product sheet, page 2" },
  { q: "How soon can we get it?", a: "14,900 feet on hand. It ships tomorrow.", from: "Warehouse count, 11:58 today" },
  { q: "Where else is it down?", a: "Oak City’s reception, since 2024. Wendy will give you a tour.", from: "Your past jobs" },
];
export function Deck() {
  const [page, setPage] = useState(0);
  const [asked, setAsked] = useState<number | null>(null);
  const go = (n: number) => {
    setAsked(null);
    setPage(n);
  };
  const p = PRODUCTS[page - 1];
  return (
    <div className={v.deck}>
      <div className={v.slide}>
        <Image src={`/rooms/${PAGES[Math.min(page, 3)]}.webp`} alt={page ? `The library with a ${p?.name ?? "Spruce"} floor` : "Stateline’s library reading room"} fill sizes="(max-width: 900px) 94vw, 760px" />
        {page === 0 && (
          <div className={v.cover}>
            <b>Stateline Library</b>
            <span>For Merrow Architecture</span>
          </div>
        )}
        {page > 0 && page < 4 && asked === null && (
          <div className={v.tag}>
            <Swatch id={p.id} />
            <span>
              <b>{p.name}</b>
              {p.line}
            </span>
          </div>
        )}
        {page === 4 && (
          <div className={v.price}>
            <b>What it costs</b>
            {PRODUCTS.slice(0, 3).map((x) => (
              <p key={x.id}>
                <span>{x.name}</span>
                <span>14,200 sq ft</span>
                <span>{money(x.price * 14200)}</span>
              </p>
            ))}
          </div>
        )}
        {asked !== null && (
          <div className={v.answer} role="status">
            <strong>{ASKS[asked].a}</strong>
            <small>{ASKS[asked].from}</small>
          </div>
        )}
      </div>
      <div className={v.pager}>
        <button type="button" onClick={() => go(page - 1)} disabled={page === 0}>Back</button>
        <span>Page {page + 1} of 5</span>
        <button type="button" onClick={() => go(page + 1)} disabled={page === 4}>Next</button>
      </div>
      <div className={v.asks}>
        <span>Somebody asks</span>
        {ASKS.map((a, i) => (
          <button key={a.q} type="button" aria-pressed={asked === i} onClick={() => { setPage(3); setAsked(asked === i ? null : i); }}>
            {a.q}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── The day on a map ── */
export function Route() {
  const { d, stopAt } = useDay();
  const near = NEARBY.find((n) => n.id === d.stop);
  return (
    <div className={v.route}>
      <RouteMap stop={d.stop} tall />
      <ol>
        {STOPS.map((s) => (
          <li key={s.t} data-open={(s.open && !near) || undefined}>
            <time>{s.open && near ? "1:45" : s.t}</time>
            <span>
              <b>{s.open && near ? near.who : s.what}</b>
              {s.open && near && <small>“{near.reply}”</small>}
            </span>
          </li>
        ))}
      </ol>
      {near ? (
        <button type="button" data-plain onClick={() => stopAt(null)}>
          Undo
        </button>
      ) : (
        <div className={v.near}>
          <b>Close to Merrow, and it’s been a while</b>
          {NEARBY.map((n) => (
            <button key={n.id} type="button" onClick={() => stopAt(n.id)}>
              <span>
                <b>{n.who}</b>
                <small>
                  {n.mins} min away. {n.seen} days. {n.jobs} open jobs, {short(n.value)}.
                </small>
              </span>
              <u>Text</u>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Follow-ups that already went out ── */
export function Sent() {
  const { d, answer } = useDay();
  const [on, setOn] = useState<Kind[]>(["sample", "quote", "bid"]);
  return (
    <div>
      <div className={v.head}>
        <h3>Six follow-ups went out this morning. Two people already answered.</h3>
      </div>
      <ul className={v.sent}>
        {FOLLOWUPS.filter((f) => on.includes(f.kind)).map((f) => (
          <li key={f.id} data-reply={f.reply ? "" : undefined}>
            <span>
              <b>{f.to}</b>
              <small>{f.about}</small>
            </span>
            <span>
              <q>{f.sent}</q>
              {f.reply && <q data-in>{f.reply}</q>}
            </span>
            {f.next &&
              (d.replies.includes(f.id) ? (
                <span className={v.ok}>{f.done}</span>
              ) : (
                <button type="button" onClick={() => answer(f.id)}>
                  {f.next}
                </button>
              ))}
          </li>
        ))}
      </ul>
      <fieldset className={v.kinds}>
        <legend>You decide what goes out on its own. Everything else waits for you.</legend>
        {KINDS.map((k) => (
          <label key={k.id}>
            <input type="checkbox" checked={on.includes(k.id)} onChange={() => setOn((x) => (x.includes(k.id) ? x.filter((y) => y !== k.id) : [...x, k.id]))} />
            <span>
              <b>{k.label}</b> {k.when}
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}

/* ── A brochure from what's in the catalog ── */
const FOR = ["Merrow Architecture", "Stateline Campus", "Red Oak Commercial"];
export function Brochure() {
  const { d, made } = useDay();
  const [who, setWho] = useState(FOR[0]);
  const [pick, setPick] = useState<ProductId[]>(["juniper", "oat", "chalk"]);
  const [price, setPrice] = useState(false);
  const paper = useRef<HTMLElement>(null);
  const toggle = (id: ProductId) => setPick((x) => (x.includes(id) ? (x.length > 1 ? x.filter((y) => y !== id) : x) : [...x, id]));
  const list = pick.map(product);
  return (
    <div className={v.make}>
      <div>
        <h3>Who’s it for?</h3>
        <div className={v.pills}>
          {FOR.map((f) => (
            <button key={f} type="button" aria-pressed={who === f} onClick={() => setWho(f)}>
              {f}
            </button>
          ))}
        </div>
        <h3>What’s in it?</h3>
        <div className={v.picks}>
          {PRODUCTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={pick.includes(p.id)} onClick={() => toggle(p.id)}>
              <Swatch id={p.id} />
              {p.name}
            </button>
          ))}
        </div>
        <label className={v.check}>
          <input type="checkbox" checked={price} onChange={(e) => setPrice(e.target.checked)} />
          Show list prices
        </label>
        <button
          type="button"
          className={v.go}
          onClick={() => {
            made();
            const page = paper.current;
            page?.setAttribute("data-printing", "");
            document.documentElement.dataset.print = "sheet";
            window.addEventListener(
              "afterprint",
              () => {
                page?.removeAttribute("data-printing");
                delete document.documentElement.dataset.print;
              },
              { once: true },
            );
            window.print();
          }}
        >
          Save it as a PDF
        </button>
        <p className={v.quiet}>{d.brochure ? "That’s a real PDF. Send it to somebody." : "This one works. You’ll get a real PDF."}</p>
      </div>
      <article ref={paper} className={v.paper} data-n={Math.min(list.length, 4)}>
        <div className={v.big}>
          <Image src={`/rooms/${list[0].room}.webp`} alt={`${list[0].where} with a ${list[0].name} floor`} fill sizes="(max-width: 900px) 90vw, 560px" loading="eager" />
        </div>
        <header>
          <h4>Floors for {who}</h4>
        </header>
        <ul>
          {list.map((p) => (
            <li key={p.id}>
              <Swatch id={p.id} />
              <span>
                <b>{p.name}</b>
                <small>{p.line}</small>
                <small>
                  {p.lead}. Wet slip {p.wet}.{price && ` $${p.price.toFixed(2)} a foot.`}
                </small>
              </span>
            </li>
          ))}
        </ul>
        <footer>Dana, Meridian Surfaces. Call or text any time.</footer>
      </article>
    </div>
  );
}

/* ── Two weeks to four months out ── */
export function Calendar() {
  const { d, invite } = useDay();
  const yes = PEOPLE.filter((p) => d.booked[p.id] === "yes").length;
  const left = PEOPLE.filter((p) => !d.booked[p.id]);
  return (
    <div className={v.cal}>
      <blockquote>
        “Look two weeks to four months out. Find the days I’ve got nothing, and fill them with people I haven’t seen in a while. Most open work first.”
      </blockquote>
      <div className={v.two}>
        <div>
          <h3 aria-live="polite">{OPEN_DAYS - yes} empty days between now and August 20</h3>
          <div className={v.months} aria-hidden="true">
            <span>May</span>
            <span>June</span>
            <span>July</span>
            <span>August</span>
          </div>
          <Heat booked={d.booked} />
          <p className={v.quiet}>Each column is a week, Monday to Friday.</p>
        </div>
        <div>
          <ul className={v.people}>
            {PEOPLE.map((p) => (
              <li key={p.id} data-s={d.booked[p.id]}>
                <span>
                  <b>{p.who}</b>
                  <small>
                    {p.firm}. {p.jobs} open jobs, {short(p.value)}. Last seen {p.seen} days ago.
                  </small>
                </span>
                <span>
                  {p.plan}
                  <small>{dayAt(p.w, p.d)}</small>
                </span>
                <span className={v.ok}>{d.booked[p.id] === "yes" ? "Booked" : d.booked[p.id] ? "Asked" : ""}</span>
              </li>
            ))}
          </ul>
          {left.length > 0 ? (
            <button type="button" className={v.go} onClick={() => invite(left.map((p) => p.id))}>
              Ask all {left.length}
            </button>
          ) : (
            <p className={v.quiet}>It looks again every Sunday night.</p>
          )}
        </div>
      </div>
    </div>
  );
}
