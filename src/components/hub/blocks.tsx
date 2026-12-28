"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { FOLLOWUPS, JOBS, MONTH, PEOPLE, PRODUCTS, SAMPLES, STOPS, STUCK, TEAM, WEEKS, money, short, type ProductId } from "@/data/day";
import type { BlockId, Look } from "@/data/workspaces";
import Ruler from "./Ruler";
import RouteMap from "./RouteMap";
import { useDay } from "./store";
import w from "./work.module.css";

export type Go = (view: string) => void;
type P = { look: Look; go?: Go };

const mine = (look: Look) => look.name === "" || look.name === "Dana" || look.name === "You";

/** Reps who aren't on the owner's short list still need a month. */
const MONTHS: Record<string, { invoiced: number; shipping: number; goal: number; open: number }> = {
  Luis: { invoiced: 91200, shipping: 14000, goal: 110000, open: 37 },
  Nell: { invoiced: 203400, shipping: 22000, goal: 210000, open: 54 },
  Sam: { invoiced: 118700, shipping: 31500, goal: 160000, open: 29 },
  Vic: { invoiced: 134900, shipping: 9000, goal: 140000, open: 96 },
  Tampa: { invoiced: 612000, shipping: 88000, goal: 720000, open: 301 },
  Abby: { invoiced: 77300, shipping: 6200, goal: 85000, open: 41 },
  Noel: { invoiced: 158800, shipping: 12400, goal: 165000, open: 63 },
};

function Rows({ rows }: { rows: [ReactNode, ReactNode, ReactNode?][] }) {
  return (
    <ul className={w.rows}>
      {rows.map(([a, b, c], i) => (
        <li key={i}>
          <span>
            <b>{a}</b>
            {c && <small>{c}</small>}
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Chip({ id }: { id: ProductId }) {
  return (
    <span className={w.chip}>
      <Image src={`/rooms/chip-${id}.webp`} alt="" fill sizes="64px" />
    </span>
  );
}

function Goal({ look, go }: P) {
  const { sum } = useDay();
  const own = mine(look);
  const m = own
    ? { invoiced: MONTH.invoiced, shipping: sum.shipping, goal: MONTH.goal, open: sum.openCount }
    : TEAM.find((t) => t.who === look.name) ?? MONTHS[look.name] ?? MONTHS.Vic;
  const lands = m.invoiced + m.shipping;
  const left = m.goal - m.invoiced;
  if (look.theme === "hub" && look.size === 0) {
    const tiles: [string, string, string][] = [
      ["Invoiced this month", money(m.invoiced), `${Math.round((m.invoiced / m.goal) * 100)}% of ${money(m.goal)}`],
      ["Left to goal", money(left), `${MONTH.daysLeft} selling days left`],
      ["Open opportunities", String(m.open), `${short(sum.openValue)} in play`],
      ["Your commission so far", money(m.invoiced * MONTH.rate), `${money(m.goal * MONTH.rate)} at goal`],
    ];
    return (
      <dl className={w.tiles}>
        {tiles.map(([a, b, c]) => (
          <div key={a}>
            <dt>{a}</dt>
            <dd>{b}</dd>
            <dd>{c}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <div className={w.goal}>
      <div>
        <p>
          <strong>{money(m.invoiced)}</strong> {look.es ? "facturado" : "invoiced"}
        </p>
        <p>
          {lands >= m.goal
            ? look.es ? "Llegas a la meta" : `On track to beat it by ${money(lands - m.goal)}`
            : look.es ? `Faltan ${money(left)}` : `${money(left)} to go, ${MONTH.daysLeft} days left`}
        </p>
      </div>
      <Ruler invoiced={m.invoiced} shipping={m.shipping} goal={m.goal} waiting={own ? sum.waiting : 0} />
      {go && (
        <button type="button" className={w.link} onClick={() => go("month")}>
          What gets it over the line
        </button>
      )}
    </div>
  );
}

function Okay({ look, go }: P) {
  const { d } = useDay();
  const own = mine(look);
  const rows: [string, number, string][] = own
    ? [
        ["samples", SAMPLES.length - d.samples.length, "sample orders in your email"],
        ["jobs", JOBS.filter((j) => !d.jobs[j.id]).length, "quoted jobs the ERP doesn’t have"],
        ["month", STUCK.filter((x) => d.ship[x.id] !== "set").length, "orders with no delivery date"],
      ]
    : [
        ["samples", (look.name.length % 4) + 2, look.es ? "muestras por aprobar" : "sample orders to okay"],
        ["jobs", (look.name.length % 3) + 1, look.es ? "obras nuevas para el sistema" : "new jobs for the ERP"],
      ];
  return (
    <>
      <h4>{look.es ? "Esperan tu visto bueno" : "Waiting on your okay"}</h4>
      <ul className={w.okay}>
        {rows.map(([view, n, label]) => (
          <li key={view} data-clear={n === 0 || undefined}>
            <strong>{n}</strong>
            <span>{label}</span>
            {go && (
              <button type="button" onClick={() => go(view)}>
                {n === 0 ? "Done" : "Review"}
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

const DAYS: Record<string, [string, string, string][]> = {
  Ray: [["7:00", "Fire Station 6", "Superintendent, coffee"], ["9:30", "Eastover Offices", "Walk it with Lattice"], ["1:00", "Gatewood", "Bid room"]],
  Theo: [["9:00", "Coastal Tile", "First time meeting them"], ["11:30", "Pell House Architects", "Lunch and learn"], ["2:00", "Harbor Point Condos", "Measure"]],
  Joel: [["10:00", "Cardinal Properties", "Quarterly review"], ["1:30", "Pinnacle Hospitality", "Contract pricing"], ["4:00", "Warehouse call", "Ship dates"]],
  Nell: [["8:00", "Harborview Medical", "Infection control"], ["11:00", "Ballantyne Clinic", "Exam rooms"], ["2:30", "Triangle Medical", "Samples"]],
  Vic: [["8:15", "Pierpoint Plaza", "4th floor"], ["9:00", "Oak City Offices", "Reception"], ["9:40", "Bristol Retail", "Two units"]],
  Abby: [["9:00", "Juniper Hotel kitchen", "Chef and owner"], ["1:00", "Haber & Sons", "Second location"], ["3:30", "Dock Street Oyster", "Measure"]],
  Noel: [["9:30", "Lakemont Commons", "Building C"], ["11:00", "Cardinal Properties", "Three turnovers"], ["2:00", "Guilford Row", "Walk units"]],
};

function Today({ look, go }: P) {
  const { d } = useDay();
  const rows: [string, string, string, boolean?][] = mine(look)
    ? STOPS.map((x) =>
        x.open && d.stop
          ? ([x.t, `Drop in on ${d.stop === "calder" ? "Rita Calder" : "Sofia Marino"}`, "She said come by", false] as [string, string, string, boolean])
          : ([x.t, x.what, x.ready, x.open] as [string, string, string, boolean | undefined]),
      )
    : DAYS[look.name] ?? DAYS.Vic;
  return (
    <>
      <h4>{look.es ? "Hoy" : "Today"}</h4>
      <ol className={w.day}>
        {rows.map(([t, a, b, open]) => (
          <li key={t} data-open={open || undefined}>
            <time>{t}</time>
            <span>
              <b>{a}</b>
              <small>{b}</small>
            </span>
            {go && open && (
              <button type="button" onClick={() => go("route")}>
                Fill it
              </button>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}

function Lunch({ look, go }: P) {
  const sam = look.name === "Sam";
  return (
    <div className={w.lunch}>
      <div className={w.photo}>
        <Image src={`/rooms/${sam ? "library-oat" : "library-juniper"}.webp`} alt="A library reading room with a new terrazzo floor" fill sizes="(max-width: 700px) 90vw, 420px" />
      </div>
      <h4>{sam ? "Lobby pitch, 11:00, Juniper Hotel" : "Lunch and learn, 12:00, Merrow Architecture"}</h4>
      <p>{sam ? "Four pages. Opens on their front desk." : "The deck’s built and opens on their library. 11 people, and lunch lands at 11:40."}</p>
      {go && (
        <button type="button" className={w.link} onClick={() => go("lunch")}>
          Flip through the deck
        </button>
      )}
    </div>
  );
}

function Sent({ look, go }: P) {
  const rows = look.name === "Nell" ? FOLLOWUPS.slice(1, 4) : FOLLOWUPS.slice(0, 3);
  return (
    <>
      <h4>{FOLLOWUPS.length} follow-ups went out at 6:00</h4>
      <Rows rows={rows.map((f) => [f.to, f.reply ? <em key={f.id}>Answered</em> : "Sent", f.reply ? `“${f.reply}”` : f.about])} />
      {go && (
        <button type="button" className={w.link} onClick={() => go("sent")}>
          See all six
        </button>
      )}
    </>
  );
}

export function Heat({ booked = {} }: { booked?: Record<string, "asked" | "yes"> }) {
  return (
    <div className={w.heat} role="img" aria-label="Sixteen weeks from May 3, with the empty days outlined">
      {[0, 1, 2, 3, 4].flatMap((day) =>
        WEEKS.map((week, i) => {
          const person = PEOPLE.find((p) => p.w === i && p.d === day);
          const state = person && booked[person.id] ? booked[person.id] : week[day];
          return <i key={`${i}-${day}`} data-s={state} data-pick={person ? "" : undefined} />;
        }),
      )}
    </div>
  );
}

function People({ look, go }: P) {
  const { d } = useDay();
  const own = mine(look);
  const people = own ? PEOPLE.slice(0, 3) : PEOPLE.slice(2, 5);
  return (
    <>
      <h4>{own ? "32 empty days, May to August" : "Haven’t seen lately"}</h4>
      <Heat booked={own ? d.booked : {}} />
      <Rows rows={people.map((p) => [p.who, `${p.seen} days`, `${p.jobs} open jobs, ${short(p.value)}`])} />
      {go && (
        <button type="button" className={w.link} onClick={() => go("calendar")}>
          Fill my calendar
        </button>
      )}
    </>
  );
}

function RouteBlock({ look, go }: P) {
  const { d } = useDay();
  return (
    <>
      <RouteMap stop={mine(look) ? d.stop : null} />
      <h4>{look.name === "Ray" ? "Leave by 6:35. Fire Station 6." : "Leave by 8:05. Stateline Library."}</h4>
      <p>{look.name === "Ray" ? "7 stops, 2 h 10 min of driving." : "4 stops, 1 h 25 min of driving."}</p>
      {go && (
        <button type="button" className={w.link} onClick={() => go("route")}>
          Open the route
        </button>
      )}
    </>
  );
}

const STAGES: [string, number, number, string][] = [
  ["Lead", 19, 402000, "Lakemont Commons"],
  ["Qualified", 16, 511000, "Meridian Tower 12F"],
  ["Specified", 11, 488000, "Oak City Reception"],
  ["Quoted", 13, 668000, "Stateline Library"],
  ["PO in", 2, 71000, "Harborview Medical"],
];
function Pipeline({ look, go }: P) {
  const k = look.name === "Joel" ? 1.84 : 1;
  return (
    <>
      <h4>Open jobs, by stage</h4>
      <table className={w.stages}>
        <tbody>
          {STAGES.map(([name, n, v, top]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{Math.round(n * k)}</td>
              <td>
                <i style={{ width: `${(v / 668000) * 100}%` }} />
              </td>
              <td>{short(v * k)}</td>
              <td>{top}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {go && (
        <button type="button" className={w.link} onClick={() => go("jobs")}>
          4 more jobs aren’t in here yet
        </button>
      )}
    </>
  );
}

function Catalog({ go }: P) {
  return (
    <>
      <h4>Catalog</h4>
      <div className={w.chips}>
        {PRODUCTS.map((p) => (
          <figure key={p.id}>
            <Chip id={p.id} />
            <figcaption>
              {p.name}
              <small>{p.stock.toLocaleString("en-US")} ft</small>
            </figcaption>
          </figure>
        ))}
      </div>
      {go && (
        <button type="button" className={w.link} onClick={() => go("brochure")}>
          Make a brochure
        </button>
      )}
    </>
  );
}

/* ── The things reps built for themselves ── */

const BIDS: [string, string, string[], number][] = [
  ["Hillcrest Rec", "Tue", ["Summit Park", "Lattice", "Ironhill"], 2],
  ["Midtown Dental", "Thu", ["Keystone", "Red Oak"], 1],
  ["Fire Station 6", "Fri", ["Summit Park", "Hartwell", "TrueNorth", "Bluffline"], 0],
];
const BIDS_TAMPA: typeof BIDS = [["Bayshore Clinic", "Wed", ["Tarpon", "Coastal"], 1], ["Ybor Market", "Fri", ["Tarpon", "Gulf Build", "Ferris"], 0]];
const BIDS_LUIS: typeof BIDS = [["Bomberos 6", "vie", ["Summit Park", "Hartwell"], 1], ["Clínica Dental", "jue", ["Keystone"], 1]];
function Bids({ look }: P) {
  const [called, setCalled] = useState<string[]>([]);
  const list = look.name === "Tampa" ? BIDS_TAMPA : look.es ? BIDS_LUIS : BIDS;
  return (
    <>
      <h4>{look.es ? "Se licitan esta semana" : "Bidding this week"}</h4>
      <ul className={w.bids}>
        {list.map(([job, day, who, already]) => (
          <li key={job}>
            <p>
              <b>{job}</b> <span>{day}</span>
            </p>
            <div>
              {who.map((c, i) => {
                const on = i < already || called.includes(job + c);
                return (
                  <button key={c} type="button" aria-pressed={on} onClick={() => setCalled((x) => (x.includes(job + c) ? x.filter((y) => y !== job + c) : [...x, job + c]))}>
                    {c}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <p className={w.note}>{look.es ? "Toca a quien ya llamaste." : "Tap who you’ve called."}</p>
    </>
  );
}

function Handoff() {
  return (
    <>
      <h4>You haven’t met these three</h4>
      <ul className={w.meet}>
        <li>
          <b>Coastal Tile</b>
          <small>Bought $212k last year, then went quiet in January.</small>
          <p>“I’ve got your account now. Did the September order ever get made right?”</p>
        </li>
        <li>
          <b>Pell House Architects</b>
          <small>Has used Chalk in four schools.</small>
          <p>“I saw Chalk in the Oakdale hallway. What’s the next school?”</p>
        </li>
        <li>
          <b>Harbor Point Condos</b>
          <small>Three quotes since fall. Nobody called back.</small>
          <p>“That one’s on us. Can I come measure?”</p>
        </li>
      </ul>
    </>
  );
}

function Closer() {
  const [set, setSet] = useState<string[]>([]);
  const rows: [string, number, number][] = [["Cardinal Properties", 18400, 16], ["Pinnacle Hotels", 12750, 11], ["Triangle Medical", 9300, 9], ["Bristol Retail", 6100, 6]];
  const left = rows.filter((r) => !set.includes(r[0])).reduce((n, r) => n + r[1], 0);
  return (
    <>
      <h4>{left ? `${money(left)} sold, no delivery date` : "Everything has a date"}</h4>
      <ul className={w.closer}>
        {rows.map(([job, n, days]) => (
          <li key={job} data-set={set.includes(job) || undefined}>
            <b>{job}</b>
            <span>{money(n)}</span>
            <small>{days} days on the dock</small>
            <button type="button" onClick={() => setSet((x) => [...x, job])} disabled={set.includes(job)}>
              {set.includes(job) ? "Fri, Apr 23" : "Set a date"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function Drops() {
  return (
    <>
      <h4>Entregas de hoy</h4>
      <Rows
        rows={[
          ["7:00, Bomberos 6", "3,100 pies", "Puerta este. Firma Ramón."],
          ["10:30, Clínica Dental", "1,800 pies", "Elevador reservado hasta las 11."],
          ["2:00, Eastover", "2 tarimas", "El muelle cierra a las 3."],
        ]}
      />
      <p className={w.note}>Los instaladores ya tienen el mensaje.</p>
    </>
  );
}

function Swap() {
  const [told, setTold] = useState(false);
  return (
    <div className={w.swap}>
      <Chip id="shell" />
      <div>
        <h4>Whitaker wants something cheaper than Shell at Harborview.</h4>
        <p>Diane picked Shell. She hasn’t heard about this yet.</p>
        {told ? (
          <p className={w.said}>“Heads-up before your meeting: they’re pricing a swap. Here’s how Shell gets under budget without changing the floor.”</p>
        ) : (
          <button type="button" className={w.press} onClick={() => setTold(true)}>
            Tell Diane first
          </button>
        )}
      </div>
    </div>
  );
}

function Scene() {
  const [at, setAt] = useState(52);
  return (
    <>
      <div className={w.scene} style={{ ["--at" as string]: `${at}%` }}>
        <Image src="/rooms/library-harbor.webp" alt="The room with the floor it has now" fill sizes="(max-width: 700px) 92vw, 720px" />
        <Image src="/rooms/library-juniper.webp" alt="The same room with a green Spruce floor" fill sizes="(max-width: 700px) 92vw, 720px" className={w.after} />
        <i aria-hidden="true" />
        <input type="range" min={0} max={100} value={at} aria-label="Drag the new floor across the room" onChange={(e) => setAt(Number(e.target.value))} />
      </div>
      <h4>Drag Spruce across their room</h4>
    </>
  );
}

function Sheet() {
  return (
    <div className={w.sheet}>
      <div>
        <div className={w.photo}>
          <Image src="/rooms/clinic.webp" alt="A clinic lobby with a pale floor" fill sizes="300px" />
        </div>
        <h4>For Pierpoint Plaza</h4>
        <div>
          <Chip id="shell" />
          <Chip id="oat" />
          <Chip id="harbor" />
        </div>
      </div>
      <p>
        <b>Ready to text.</b> Three floors, all in stock, his name and number at the bottom.
      </p>
    </div>
  );
}

function Stock() {
  return (
    <>
      <h4>In Tampa, ready to ship tomorrow</h4>
      <ul className={w.stock}>
        {PRODUCTS.filter((p) => p.id !== "shell").map((p) => (
          <li key={p.id}>
            <Chip id={p.id} />
            <b>{Math.round(p.stock * 0.42).toLocaleString("en-US")} ft</b>
            <span>{p.name}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Wet() {
  const [id, setId] = useState<ProductId>("juniper");
  const p = PRODUCTS.find((x) => x.id === id) ?? PRODUCTS[0];
  return (
    <div className={w.wet}>
      <h4>“Is it slippery?”</h4>
      <p>
        <strong>{p.wet}</strong> {p.name}, tested wet. Level indoor floors that get wet need 0.42.
      </p>
      <div>
        {PRODUCTS.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} aria-label={x.name} onClick={() => setId(x.id)}>
            <Chip id={x.id} />
          </button>
        ))}
      </div>
    </div>
  );
}

function Reorder() {
  const rows: [string, string, number, string][] = [
    ["Lakemont Commons, C", "9 days", 91, "1,400 ft of Oatmeal"],
    ["Guilford Row", "16 days", 78, "900 ft of Chalk"],
    ["Cardinal at Fifth", "24 days", 64, "2,100 ft of Harbor Grey"],
  ];
  return (
    <>
      <h4>Running low</h4>
      <ul className={w.reorder}>
        {rows.map(([a, b, n, c]) => (
          <li key={a}>
            <b>{a}</b>
            <span>{b}</span>
            <i>
              <u style={{ width: `${n}%` }} />
            </i>
            <small>{c}</small>
          </li>
        ))}
      </ul>
    </>
  );
}

export const BLOCKS: Record<BlockId, (p: P) => ReactNode> = {
  goal: Goal, okay: Okay, today: Today, lunch: Lunch, sent: Sent, people: People, route: RouteBlock, pipeline: Pipeline, catalog: Catalog,
  bids: Bids, handoff: Handoff, closer: Closer, drops: Drops, swap: Swap, scene: Scene, sheet: Sheet, stock: Stock, wet: Wet, reorder: Reorder,
};
