/** The homepage story: one job, seen five ways. Every name and number is made up. */

export const JOB = {
  name: "Lakeview Library",
  detail: "14,200 sq ft of terrazzo",
  quote: "$86,400",
  quietDays: 9,
  samples: 3,
};

export type Step = {
  id: string;
  title: string;
  body: string;
  status: string;
  link?: { href: string; label: string };
};

export const STEPS: Step[] = [
  {
    id: "one-place",
    title: "Everything about it,\nin one place.",
    body: "The architect, the contractor, the samples, the quote, this morning’s email. They already belong together. Clea connects them where they are, so your ERP and your inbox stay right where you left them.",
    status: "In development",
  },
  {
    id: "own-way",
    title: "Everyone sees it\ntheir own way.",
    body: "The rep needs the next visit. Inside sales needs the line items. The manager wants to know what’s gone quiet. Each of them gets their own screen, and every screen agrees, because there’s only one job underneath.",
    status: "In development",
  },
  {
    id: "say-so",
    title: "Want it different?\nSay so.",
    body: "Ask for the screen you want in plain words. Borrow a teammate’s setup and make it yours. Put it back the way it was. It changes for you and nobody else.",
    status: "In development",
  },
  {
    id: "your-call",
    title: "It does the legwork.\nYou make the call.",
    body: "It reads the email, finds the match, shows you what it ruled out, and waits. You choose who decides what. Each decision stays with the job, so the next person starts a step ahead.",
    status: "Runs on this site today, for purchase orders",
    link: { href: "/po-idp", label: "Try it on a purchase order" },
  },
  {
    id: "plugs-in",
    title: "Whatever comes\nnext plugs in.",
    body: "The tools your team likes will keep changing. The job underneath doesn’t have to. Ask from your own screen, from Copilot, from Claude, or from something that isn’t out yet. Same answer, same permissions.",
    status: "In development",
  },
];

export type Piece = { id: string; label: string; value: string; home: string };

/** Left column is people, right column is the work. */
export const PIECES: Piece[] = [
  { id: "architect", label: "Architect", value: "Moss & Lane", home: "Usually kept in a rep’s phone contacts." },
  { id: "samples", label: "Samples", value: "2 delivered, 1 waiting", home: "Usually kept in a spreadsheet." },
  { id: "contractor", label: "Contractor", value: "Harlan Build Co.", home: "Usually kept in the CRM." },
  { id: "quote", label: "Quote", value: "$86,400, sent 9 days ago", home: "Usually kept in the quoting system." },
  { id: "installer", label: "Flooring sub", value: "Northside Flooring", home: "Usually kept in the CRM." },
  { id: "stock", label: "Stock", value: "15,100 sq ft on hand", home: "Usually kept in the ERP." },
  { id: "visit", label: "Next visit", value: "Thursday, 10:00", home: "Usually kept on one person’s calendar." },
  { id: "email", label: "Email", value: "Northside wrote today", home: "Usually kept in one person’s inbox." },
];

export type ViewId = "rep" | "inside" | "manager";

export const VIEWS: { id: ViewId; label: string }[] = [
  { id: "rep", label: "Outside rep" },
  { id: "inside", label: "Inside sales" },
  { id: "manager", label: "Manager" },
];

export const QUOTE_LINES = [
  { item: "Terrazzo tile, 24×24, Harbor Grey", qty: "14,200 sq ft", total: "$76,680" },
  { item: "Setting mortar", qty: "142 bags", total: "$5,396" },
  { item: "Edge trim", qty: "460 ft", total: "$4,324" },
];

export type BlockId = "visit" | "samples" | "email" | "quote" | "specs" | "talk";

export const DEFAULT_LAYOUT: BlockId[] = ["visit", "email", "samples", "quote"];

export const REQUESTS: { ask: string; layout: BlockId[]; reply: string }[] = [
  {
    ask: "Samples first. Email at the bottom.",
    layout: ["samples", "visit", "quote", "email"],
    reply: "Done. Samples are first and email is last.",
  },
  {
    ask: "Just my next visit and a talk button.",
    layout: ["visit", "talk"],
    reply: "Done. The rest is one ask away.",
  },
  {
    ask: "Set mine up like Dana’s.",
    layout: ["specs", "visit", "samples"],
    reply: "Copied. This one’s yours now, and Dana’s stays as it was.",
  },
];

export const CANDIDATES = [
  { name: "Harbor Grey, 24×24", why: "Matches the sample approved on this job", pick: true },
  { name: "Harbor Grey, 12×24", why: "Right color, wrong size", pick: false },
  { name: "Stone Grey, 24×24", why: "Right size, not on this job", pick: false },
];

export const DECIDERS = [
  { what: "Order samples", who: "The rep" },
  { what: "Send a quote", who: "Inside sales" },
  { what: "Change a price", who: "A manager" },
];

export const PLUGS = [
  { id: "clea", label: "Your screen", from: "Asked on your own screen" },
  { id: "copilot", label: "Copilot", from: "Asked in Copilot" },
  { id: "claude", label: "Claude", from: "Asked in Claude" },
  { id: "next", label: "Something new", from: "Asked in something that isn’t out yet" },
];
