/** One made-up Tuesday for one made-up rep, using the accounts and jobs from the Sales Hub example database. All of it is invented. */

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
export const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000)}k`);

/* ── The month ── */
export const MONTH = { name: "April", goal: 185000, invoiced: 146800, shipping: 19600, daysLeft: 9, rate: 0.04 };
export const OPEN = { count: 61, value: 2140000 };
export const PAST = [
  { m: "Jan", goal: 170000, done: 171200 },
  { m: "Feb", goal: 170000, done: 158400 },
  { m: "Mar", goal: 185000, done: 203900 },
];

/** Sold, sitting in the warehouse, and not invoiced until somebody picks a delivery day. */
export const STUCK = [
  { id: "88214", job: "Harborview Medical", amount: 11900, why: "On the dock since April 9.", who: "Jenna at Whitaker", day: "Thu, Apr 22" },
  { id: "88176", job: "Pierpoint Plaza", amount: 8350, why: "Nobody gave us a site contact.", who: "Hank at Gatewood", day: "Mon, Apr 26" },
  { id: "88302", job: "Lakemont Commons", amount: 7400, why: "Approved. Never scheduled.", who: "Tess at Lakemont", day: "Wed, Apr 28" },
];

/* ── Products ── */
export type ProductId = "harbor" | "oat" | "juniper" | "chalk" | "shell";
export type Product = {
  id: ProductId;
  name: string;
  line: string;
  room: string;
  where: string;
  stock: number;
  lead: string;
  wet: string;
  price: number;
};
export const PRODUCTS: Product[] = [
  { id: "harbor", name: "Harbor Grey", line: "Quiet, with a little sparkle.", room: "library-harbor", where: "A library reading room", stock: 15100, lead: "Ships tomorrow", wet: "0.48", price: 6.1 },
  { id: "oat", name: "Oatmeal", line: "Warm. Kind to muddy boots.", room: "library-oat", where: "A library reading room", stock: 6400, lead: "Ships tomorrow", wet: "0.47", price: 5.9 },
  { id: "juniper", name: "Spruce", line: "The one people remember.", room: "library-juniper", where: "A library reading room", stock: 14900, lead: "Ships tomorrow", wet: "0.52", price: 6.65 },
  { id: "chalk", name: "Chalk", line: "Bright, and easy to mop.", room: "school", where: "A school corridor", stock: 22300, lead: "Ships tomorrow", wet: "0.46", price: 4.8 },
  { id: "shell", name: "Shell", line: "Soft underfoot, soft on the eyes.", room: "clinic", where: "A clinic lobby", stock: 3200, lead: "Two weeks", wet: "0.5", price: 5.4 },
];
export const product = (id: ProductId) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];

/* ── Today ── */
export const STOPS = [
  { t: "8:30", what: "Site walk, Stateline Library", who: "Marcus Hale, Stonebridge", ready: "Your $86,400 quote has been quiet nine days. Ask what’s holding it up." },
  { t: "10:15", what: "Coffee, Keystone Interiors", who: "Miles Overton", ready: "He’s bidding three of your jobs. Two are due this month." },
  { t: "12:00", what: "Lunch and learn, Merrow Architecture", who: "Lauren Tate and 10 others", ready: "Deck’s built. Lunch for 11 is ordered.", lunch: true },
  { t: "1:30", what: "Open until 3:00", who: "", ready: "Two customers are close by.", open: true },
  { t: "3:15", what: "Punch list, Harborview Medical", who: "Jenna Fox, Whitaker", ready: "Photos and the signed order are attached." },
];

/** Somebody nearby worth an open hour and a half. */
export const NEARBY = [
  { id: "calder", who: "Rita Calder", firm: "Calder Design Partners", mins: 6, seen: 71, jobs: 5, value: 122000, reply: "I’m in. Come on by." },
  { id: "atelier", who: "Sofia Marino", firm: "Atelier North", mins: 9, seen: 59, jobs: 3, value: 52400, reply: "Sure, 1:45 works." },
];

/* ── Sample orders sitting in her email ── */
export type Line = { p: ProductId; size: string; qty: number };
export const SAMPLES: {
  id: string;
  from: string;
  firm: string;
  at: string;
  /** Text in [brackets] is what the order was read from. */
  said: string;
  lines: Line[];
  to: string;
  choose?: { p: ProductId; why: string }[];
}[] = [
  {
    id: "S-2291",
    from: "Lauren Tate",
    firm: "Merrow Architecture",
    at: "6:12 AM",
    said: "Could I get [two 12x12s each of Harbor Grey and Oatmeal] for the Stateline board? Need them [by Friday].",
    lines: [{ p: "harbor", size: "12x12", qty: 2 }, { p: "oat", size: "12x12", qty: 2 }],
    to: "You’ll see her at noon. Hand them over.",
  },
  {
    id: "S-2292",
    from: "Miles Overton",
    firm: "Keystone Interiors",
    at: "Mon, 9:40 PM",
    said: "need [a full size of spruce] for the clinic job, [owner mtg thurs]",
    lines: [{ p: "juniper", size: "24x24", qty: 1 }],
    to: "Overnight to Keystone. There Wednesday.",
  },
  {
    id: "S-2293",
    from: "Sofia Marino",
    firm: "Atelier North",
    at: "Mon, 5:18 PM",
    said: "Hey, can you send me [that grey one from the clinic]?",
    lines: [],
    to: "To her studio. There Thursday.",
    choose: [
      { p: "shell", why: "went in the clinic lobby" },
      { p: "harbor", why: "you showed her in March" },
    ],
  },
  {
    id: "S-2294",
    from: "Hank Sorrell",
    firm: "Gatewood Construction",
    at: "Mon, 4:02 PM",
    said: "FW: FW: samples. [chalk 6x6, 4 of them], send to [the trailer at Pierpoint] not our office",
    lines: [{ p: "chalk", size: "6x6", qty: 4 }],
    to: "To the Pierpoint trailer. There Friday.",
  },
];

/* ── Jobs people asked her to quote that the ERP has never seen ── */
export const JOBS = [
  { id: "fire", job: "Fire Station 6", who: "Summit Park Builders", asked: "Emailed a finish schedule April 14", feet: 3100, value: 38500, bid: "May 6" },
  { id: "east", job: "Eastover Offices", who: "Keystone and Lattice", asked: "Two contractors bidding the same job", feet: 5000, value: 61400, bid: "May 14" },
  { id: "dental", job: "Midtown Dental", who: "Keystone Interiors", asked: "One line at the bottom of an April 12 email", feet: 1800, value: 22000, bid: "Apr 29" },
  { id: "rec", job: "Hillcrest Rec Center", who: "Guilford Civic Trust", asked: "Texted a photo of the plans April 8", feet: 1600, value: 19800, bid: "Apr 27" },
];

/* ── What she says in the car, and what gets filed ── */
export const NOTE =
  "Marcus says the bid moved to May fourteenth. They love the Spruce but the budget’s tight. Send him a full-size sample and remind me Friday.";
export const FILED = [
  { what: "Visit logged", detail: "Stateline Library, 8:30 to 9:05" },
  { what: "Bid date moved", detail: "April 30 to May 14" },
  { what: "Sample ordered", detail: "Spruce, full size, to Marcus" },
  { what: "Follow-up set", detail: "Marcus, Friday at 9:00" },
];

/* ── Follow-ups that already went out ── */
export type Kind = "sample" | "quote" | "bid";
export const KINDS: { id: Kind; label: string; when: string }[] = [
  { id: "sample", label: "Samples", when: "3 days after they land" },
  { id: "quote", label: "Quotes", when: "after 7 quiet days" },
  { id: "bid", label: "Bids", when: "the morning after they’re due" },
];
export const FOLLOWUPS: { id: string; kind: Kind; to: string; about: string; sent: string; reply?: string; next?: string; done?: string }[] = [
  {
    id: "f1",
    kind: "sample",
    to: "Miles, Keystone Interiors",
    about: "Oatmeal, landed Friday",
    sent: "Did the Oatmeal make it? Is it the one?",
    reply: "Yes! Owner picked it. Can you quote 4,200 feet?",
    next: "Send it to quotes",
    done: "With the quotes team. He’ll have it by noon.",
  },
  {
    id: "f2",
    kind: "quote",
    to: "Imani, Red Oak Commercial",
    about: "Ballantyne Clinic, $41,250, quiet 7 days",
    sent: "Still planning on June for the exam rooms? Your number’s good through May.",
    reply: "Board votes Thursday. You’re in it.",
    next: "Check back Friday",
    done: "It’s on Friday’s list.",
  },
  { id: "f3", kind: "bid", to: "All three bidders, Juniper Hotel", about: "$211,000, due yesterday", sent: "Hear anything on Juniper yet? I’ve got the material held." },
  { id: "f4", kind: "quote", to: "Alicia, Stonebridge", about: "Meridian Tower, $57,300, quiet 8 days", sent: "Anything you need from me before the 6th?" },
  { id: "f5", kind: "sample", to: "Ben, Calder Design Partners", about: "Shell, landed Friday", sent: "Did Shell work with the wall color?" },
  { id: "f6", kind: "bid", to: "Noah, Lattice Build Co", about: "Crownridge lobby, $18,900, due yesterday", sent: "Did you land Crownridge?" },
];

/* ── Two weeks to four months out ── */
/** Monday to Friday for sixteen weeks from May 3. x booked, o open, h holiday. */
export const WEEKS = [
  "xxxox", "xoxxo", "xxoxx", "oxxxo", "hxoxx", "xxxox", "xooxx", "xxxxh",
  "xoxoo", "hoxxo", "oxoxx", "ooxxo", "xoxoo", "oxoox", "ooxox", "xooxo",
];
export const WEEK_ONE = Date.UTC(2027, 4, 3);
export const dayAt = (w: number, d: number) =>
  new Date(WEEK_ONE + (w * 7 + d) * 864e5).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
export const OPEN_DAYS = WEEKS.join("").split("o").length - 1;

export const PEOPLE = [
  { id: "shao", who: "Peter Shao", firm: "Arcline Collective", jobs: 10, value: 412000, seen: 94, plan: "Lunch and learn", w: 1, d: 1 },
  { id: "keller", who: "Diane Keller", firm: "Harborview Medical", jobs: 7, value: 301000, seen: 102, plan: "Lunch and learn", w: 5, d: 3 },
  { id: "nair", who: "Priya Nair", firm: "Crestline Builders", jobs: 6, value: 214000, seen: 81, plan: "Coffee", w: 0, d: 3 },
  { id: "sorrell", who: "Hank Sorrell", firm: "Gatewood Construction", jobs: 5, value: 143500, seen: 68, plan: "Breakfast", w: 1, d: 4 },
  { id: "tatum", who: "Rob Tatum", firm: "Stateline Campus", jobs: 4, value: 128900, seen: 77, plan: "Summer walk-through", w: 2, d: 2 },
  { id: "chen", who: "Ivy Chen", firm: "Crownridge Hotels", jobs: 2, value: 118000, seen: 120, plan: "Sample drop", w: 6, d: 1 },
];

/* ── The team, as the owner sees it ── */
export const TEAM = [
  { id: "dana", who: "Dana", where: "Architects, downtown", invoiced: 146800, shipping: 19600, goal: 185000, open: 61, found: 4, foundValue: 141700, days: OPEN_DAYS },
  { id: "ray", who: "Ray", where: "Contractors, north side", invoiced: 171300, shipping: 24000, goal: 190000, open: 88, found: 6, foundValue: 263000, days: 12 },
  { id: "theo", who: "Theo", where: "New in October, coast", invoiced: 52400, shipping: 9800, goal: 70000, open: 24, found: 3, foundValue: 58400, days: 47 },
  { id: "joel", who: "Joel", where: "Big accounts, statewide", invoiced: 188900, shipping: 31000, goal: 215000, open: 112, found: 9, foundValue: 402500, days: 8 },
];
