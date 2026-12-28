"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { JOBS, MONTH, OPEN, PEOPLE, SAMPLES, STUCK, type ProductId } from "@/data/day";

/** What the visitor has handled so far. Every panel on the page reads from this one place. */
type Done = {
  ship: Record<string, "asked" | "set">;
  samples: string[];
  grey: ProductId | null;
  jobs: Record<string, "added" | "skipped">;
  filed: boolean;
  warned: boolean;
  stop: string | null;
  replies: string[];
  booked: Record<string, "asked" | "yes">;
  brochure: boolean;
  taps: number;
};

const FRESH: Done = {
  ship: {}, samples: [], grey: null, jobs: {}, filed: false, warned: false, stop: null, replies: [], booked: {}, brochure: false, taps: 0,
};

/** Rough minutes each piece takes by hand. They're guesses, and the page says so. */
const MINUTES = { sample: 9, job: 8, ship: 6, note: 20, person: 5, brochure: 20 };

function add(d: Done) {
  const dated = STUCK.filter((s) => d.ship[s.id] === "set").reduce((n, s) => n + s.amount, 0);
  const added = JOBS.filter((j) => d.jobs[j.id] === "added");
  const minutes =
    (SAMPLES.length - d.samples.length) * MINUTES.sample +
    JOBS.filter((j) => !d.jobs[j.id]).length * MINUTES.job +
    STUCK.filter((s) => !d.ship[s.id]).length * MINUTES.ship +
    (d.filed ? 0 : MINUTES.note) +
    PEOPLE.filter((p) => !d.booked[p.id]).length * MINUTES.person +
    (d.brochure ? 0 : MINUTES.brochure);
  const shipping = MONTH.shipping + dated;
  return {
    shipping,
    waiting: STUCK.reduce((n, s) => n + s.amount, 0) - dated,
    lands: MONTH.invoiced + shipping,
    openCount: OPEN.count + added.length,
    openValue: OPEN.value + added.reduce((n, j) => n + j.value, 0),
    addedValue: added.reduce((n, j) => n + j.value, 0),
    minutes,
  };
}

export const ALL_MINUTES = add(FRESH).minutes;
export const hm = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`);

type Ctx = {
  d: Done;
  sum: ReturnType<typeof add>;
  ask: (id: string) => void;
  place: (ids: string[]) => void;
  pickGrey: (p: ProductId) => void;
  job: (ids: string[], as: "added" | "skipped") => void;
  file: () => void;
  warn: () => void;
  stopAt: (id: string | null) => void;
  answer: (id: string) => void;
  invite: (ids: string[]) => void;
  made: () => void;
  finish: () => void;
  startOver: () => void;
};

const DayContext = createContext<Ctx | null>(null);

export function DayProvider({ children }: { children: ReactNode }) {
  const [d, setD] = useState<Done>(FRESH);

  const value = useMemo<Ctx>(() => {
    const tap = (change: (d: Done) => Partial<Done>) => setD((x) => ({ ...x, ...change(x), taps: x.taps + 1 }));
    const later = (ms: number, change: (d: Done) => Partial<Done>) => window.setTimeout(() => setD((x) => ({ ...x, ...change(x) })), ms);
    return {
      d,
      sum: add(d),
      ask: (id) => {
        tap((x) => ({ ship: { ...x.ship, [id]: "asked" } }));
        later(1300, (x) => (x.ship[id] ? { ship: { ...x.ship, [id]: "set" } } : {}));
      },
      place: (ids) => tap((x) => ({ samples: [...new Set([...x.samples, ...ids])] })),
      pickGrey: (p) => tap(() => ({ grey: p })),
      job: (ids, as) => tap((x) => ({ jobs: { ...x.jobs, ...Object.fromEntries(ids.map((i) => [i, as])) } })),
      file: () => tap(() => ({ filed: true })),
      warn: () => tap(() => ({ warned: true })),
      stopAt: (id) => tap(() => ({ stop: id })),
      answer: (id) => tap((x) => ({ replies: [...x.replies, id] })),
      invite: (ids) => {
        tap((x) => ({ booked: { ...Object.fromEntries(ids.map((i) => [i, "asked" as const])), ...x.booked } }));
        ids.forEach((id, i) => later(900 + i * 420, (x) => (x.booked[id] ? { booked: { ...x.booked, [id]: "yes" } } : {})));
      },
      made: () => tap(() => ({ brochure: true })),
      finish: () =>
        setD((x) => ({
          ...x,
          ship: Object.fromEntries(STUCK.map((s) => [s.id, "set" as const])),
          samples: SAMPLES.map((s) => s.id),
          grey: x.grey ?? "shell",
          jobs: { ...Object.fromEntries(JOBS.map((j) => [j.id, "added" as const])), ...x.jobs },
          filed: true,
          booked: Object.fromEntries(PEOPLE.map((p) => [p.id, "yes" as const])),
          brochure: true,
          taps: x.taps + 1,
        })),
      startOver: () => setD(FRESH),
    };
  }, [d]);

  return <DayContext value={value}>{children}</DayContext>;
}

export function useDay() {
  const ctx = useContext(DayContext);
  if (!ctx) throw new Error("useDay must be used inside DayProvider");
  return ctx;
}
