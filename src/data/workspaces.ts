/** Sales Hub out of the box, Dana's version of it, and everybody who copied Dana. */

export type BlockId =
  | "goal" | "okay" | "today" | "lunch" | "sent" | "people" | "route" | "pipeline" | "catalog"
  | "bids" | "handoff" | "closer" | "drops" | "swap" | "scene" | "sheet" | "stock" | "wet" | "reorder";

export type ThemeId = "hub" | "plum" | "road" | "sky" | "ledger" | "terra" | "clinic" | "night" | "pink" | "harbor" | "olive" | "brick" | "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "white" | "brown";

export type Look = { theme: ThemeId; size: 0 | 1 | 2; blocks: BlockId[]; name: string; es?: boolean };

export const BASE: Look = { theme: "hub", size: 0, blocks: ["goal", "today", "route", "pipeline", "sent", "catalog"], name: "" };

/** What Dana asked for, in order, and what the screen became. */
export const DANA_ASKED: { said: string; look: Look }[] = [
  { said: "Put my goal on top. Big.", look: { ...BASE, name: "Dana", size: 1, blocks: ["goal", "today", "route", "pipeline", "sent", "catalog"] } },
  { said: "Anything waiting on me goes right under it. Lose the pipeline.", look: { ...BASE, name: "Dana", size: 1, blocks: ["goal", "okay", "today", "route", "sent"] } },
  { said: "I do four lunch and learns a week. Tell me who’s coming and build the deck.", look: { ...BASE, name: "Dana", size: 1, blocks: ["goal", "okay", "lunch", "today", "sent"] } },
  { said: "Find my empty days, two weeks to four months out. Fill them with people I haven’t seen.", look: { ...BASE, name: "Dana", size: 1, blocks: ["goal", "okay", "lunch", "today", "people", "sent"] } },
  { said: "And make it purple and pink.", look: { theme: "plum", name: "Dana", size: 1, blocks: ["goal", "okay", "lunch", "today", "people", "sent"] } },
];
export const DANA = DANA_ASKED[DANA_ASKED.length - 1].look;

/** The family tree. `built` is the thing each rep added that nobody else had. */
export const FORKS: { id: string; from: string | null; sells: string; built: string; why: string; x: number; y: number; look: Look }[] = [
  {
    id: "dana", from: null, sells: "Architects, downtown", x: 50, y: 7,
    built: "Lunch and learns that build themselves",
    why: "The deck opens on the architect’s own building. The guest list, the lunch order and the samples to bring come with it.",
    look: DANA,
  },
  {
    id: "ray", from: "dana", sells: "Contractors, 27 years on the road", x: 19, y: 32,
    built: "A bid board",
    why: "Every job due this week, and every contractor bidding it. He knows who to call before lunch and who to call the morning after.",
    look: { theme: "road", size: 2, name: "Ray", blocks: ["bids", "route", "okay", "goal"] },
  },
  {
    id: "theo", from: "dana", sells: "New in October, took over the coast", x: 51, y: 36,
    built: "The people he inherited",
    why: "The last rep left 140 customers and no notes. This pulls what each one bought, and what to say when he walks in.",
    look: { theme: "sky", size: 1, name: "Theo", blocks: ["handoff", "people", "today", "goal"] },
  },
  {
    id: "joel", from: "dana", sells: "Big accounts, 112 open jobs", x: 82, y: 30,
    built: "A month closer",
    why: "Sold material that’s sitting in the warehouse with no delivery date. He clears it in the last week of every month.",
    look: { theme: "ledger", size: 0, name: "Joel", blocks: ["goal", "closer", "pipeline", "okay", "sent", "today"] },
  },
  {
    id: "luis", from: "ray", sells: "Installers, half of them in Spanish", x: 8, y: 61,
    built: "Deliveries, in Spanish",
    why: "What’s landing, at which door, and who’s signing. His installers get the same thing by text.",
    look: { theme: "terra", size: 1, name: "Luis", es: true, blocks: ["drops", "bids", "goal", "okay"] },
  },
  {
    id: "nell", from: "ray", sells: "Hospitals and clinics", x: 31, y: 65,
    built: "A swap alarm",
    why: "When a contractor asks for something cheaper than what the architect picked, she tells the architect first. She keeps the job.",
    look: { theme: "clinic", size: 1, name: "Nell", blocks: ["swap", "today", "sent", "goal"] },
  },
  {
    id: "sam", from: "theo", sells: "Hotels", x: 56, y: 67,
    built: "See it in the lobby",
    why: "Owners can’t picture a floor from a chip. Sam drags the new one across a photo of the room.",
    look: { theme: "night", size: 1, name: "Sam", blocks: ["scene", "lunch", "people", "goal"] },
  },
  {
    id: "vic", from: "joel", sells: "Tenant build-outs, twelve stops a day", x: 82, y: 60,
    built: "One-page brochures",
    why: "Three products, the customer’s name on top, sent from the parking lot before he starts the truck.",
    look: { theme: "pink", size: 1, name: "Vic", blocks: ["sheet", "today", "okay", "goal"] },
  },
  {
    id: "tampa", from: "nell", sells: "Six reps, one warehouse", x: 22, y: 91,
    built: "What’s on the floor right now",
    why: "They only show what the Tampa warehouse can ship tomorrow. Nobody falls in love with something on a boat.",
    look: { theme: "harbor", size: 1, name: "Tampa", blocks: ["stock", "bids", "okay", "goal"] },
  },
  {
    id: "abby", from: "sam", sells: "Restaurants", x: 59, y: 92,
    built: "The slip answer",
    why: "Every kitchen asks if it’s slippery. The rating comes off the product sheet, so it’s right every time.",
    look: { theme: "olive", size: 1, name: "Abby", blocks: ["wet", "today", "catalog", "goal"] },
  },
  {
    id: "noel", from: "vic", sells: "Landlords and property managers", x: 84, y: 89,
    built: "Reorder reminders",
    why: "Apartments turn over on a schedule. Noel calls the week before they run out.",
    look: { theme: "brick", size: 1, name: "Noel", blocks: ["reorder", "today", "sent", "goal"] },
  },
];
export const nameOf = (id: string) => (id === "tampa" ? "Tampa" : FORKS.find((f) => f.id === id)?.look.name ?? "");
