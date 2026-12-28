"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { JOBS, SAMPLES, STUCK } from "@/data/day";
import { BASE } from "@/data/workspaces";
import { BLOCKS } from "./blocks";
import { useDay } from "./store";
import * as V from "./views";
import v from "./views.module.css";
import w from "./work.module.css";
import h from "./hub.module.css";
import Workspace from "./Workspace";

function Submittals() {
  return (
    <div className={h.plain}>
      <h3>Harborview Medical’s package is ready</h3>
      <p>The architect asked for it Monday night. Here’s what’s in it.</p>
      <ul>
        <li>Shell product sheet</li>
        <li>Slip and fire test reports</li>
        <li>Install guide and warranty</li>
        <li>Cover letter, with the spec section filled in</li>
      </ul>
    </div>
  );
}
function PoIntake() {
  return (
    <div className={h.plain}>
      <h3>A PO goes in, a sales order comes out</h3>
      <p>Any line it isn’t sure about goes to a person. This part has its own demo, with a sample PO you can run.</p>
      <Link href="/po-idp">Run the PO demo</Link>
    </div>
  );
}
const Scenes = () => BLOCKS.scene({ look: BASE });

/** Sales Hub the way it comes out of the box. */
export default function Hub() {
  const { d } = useDay();
  const [view, setView] = useState("home");
  const top = useRef<HTMLDivElement>(null);
  const samples = SAMPLES.length - d.samples.length;
  const jobs = JOBS.filter((j) => !d.jobs[j.id]).length;
  const ships = STUCK.filter((s) => d.ship[s.id] !== "set").length;

  const go = (id: string) => {
    setView(id);
    const at = top.current?.getBoundingClientRect().top ?? 0;
    if (at < 60) window.scrollBy({ top: at - 84, behavior: "smooth" });
  };

  const nav: [string, string, number?][] = [
    ["home", "Mission Control"],
    ["okay", "Approvals", samples + jobs],
    ["month", "My month", ships],
    ["jobs", "CRM", jobs],
    ["sent", "Email"],
    ["samples", "Samples", samples],
    ["note", "Meetings"],
    ["lunch", "Presentations"],
    ["calendar", "Calendar"],
    ["route", "Routes"],
    ["brochure", "Catalog"],
    ["scenes", "Scenes"],
    ["po", "PO Intake"],
    ["submittals", "Submittals"],
  ];
  const views: Record<string, ReactNode> = {
    okay: (
      <div className={h.stack}>
        <V.Samples />
        <V.Jobs />
      </div>
    ),
    month: <V.Month />, jobs: <V.Jobs />, sent: <V.Sent />, samples: <V.Samples />, note: <V.CarNote />, lunch: <V.Deck />,
    calendar: <V.Calendar />, route: <V.Route />, brochure: <V.Brochure />, scenes: <Scenes />, po: <PoIntake />, submittals: <Submittals />,
  };

  return (
    <div className={h.window} ref={top}>
      <h2 className={h.hidden}>Sales Hub</h2>
      <nav className={h.rail} aria-label="Sales Hub demo">
        <p>
          <small>Clea</small>Sales Hub
        </p>
        <ul>
          {nav.map(([id, label, n]) => (
            <li key={id}>
              <button type="button" aria-current={view === id ? "page" : undefined} onClick={() => go(id)}>
                {label}
                {!!n && <b>{n}</b>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className={h.main}>
        {view === "home" ? (
          <Workspace look={BASE} go={go} />
        ) : (
          <div className={w.space} data-theme="hub">
            <div className={`${v.view} ${["note", "route"].includes(view) ? h.narrow : ""}`} key={view}>
              {views[view]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
