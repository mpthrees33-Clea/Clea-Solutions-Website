import { FORKS, type BlockId, type Look, type ThemeId } from "./workspaces";

/** A small, honest stand-in for the real thing: it understands a few dozen kinds of request. */
const BLOCK_WORDS: [BlockId, RegExp][] = [
  ["route", /\b(map|route|routes|directions|drive|driving|gps|traffic|truck|road)\b/],
  ["lunch", /\b(lunch(es)?|learns?|presentations?|decks?|slides?)\b/],
  ["today", /\b(calendar|schedule|appointments?|meetings?|visits?|stops?|today|day|next)\b/],
  ["bids", /\b(bids?|bidding|bidders)\b/],
  ["sent", /\b(follow.?ups?|quotes?|e-?mails?|inbox|messages?|quiet)\b/],
  ["okay", /\b(samples?|approvals?|orders?|waiting|to.?do|tasks?|paperwork)\b/],
  ["pipeline", /\b(pipeline|opportunit(y|ies)|opps?|jobs?|projects?|crm)\b/],
  ["people", /\b(people|customers?|clients?|accounts?|contacts?|empty days|haven'?t seen|who)\b/],
  ["stock", /\b(stock|inventory|warehouse|on hand|availability|available)\b/],
  ["closer", /\b(deliver(y|ies)|shipments?|shipping|ship dates?)\b/],
  ["goal", /\b(money|numbers?|sales|goals?|quota|commission|revenue|target|month|invoiced?|invoices)\b/],
  ["scene", /\b(photos?|pictures?|pics?|images?|rooms?|scenes?)\b/],
  ["catalog", /\b(catalogs?|products?|swatch(es)?|colou?rs)\b/],
  ["sheet", /\b(brochures?|flyers?|one.?pagers?)\b/],
  ["wet", /\b(slip|slippery|dcof|wet)\b/],
  ["reorder", /\b(reorders?|running low|repeat)\b/],
];

const NAMES: Record<BlockId, string> = {
  goal: "your goal", okay: "what’s waiting on you", today: "your day", lunch: "lunch and learns", sent: "follow-ups", people: "people to see",
  route: "your route", pipeline: "your open jobs", catalog: "the catalog", bids: "bids", handoff: "new accounts", closer: "delivery dates",
  drops: "deliveries", swap: "the swap alarm", scene: "the room", sheet: "brochures", stock: "stock", wet: "the slip rating", reorder: "reorders",
};
const list = (ids: BlockId[]) => ids.map((i) => NAMES[i]).join(" and ");
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const THEMES: [ThemeId, RegExp][] = [
  ["plum", /\b(purple|violet)\b.*\bpink\b|\bpink\b.*\b(purple|violet)\b/],
  ["road", /\b(road|street|highway|traffic) sign\b/],
  ["ledger", /\b(spreadsheet|excel)\b/],
  ["hub", /\b(dark|night|black)\b/],
  ["white", /\b(light|white|bright|plain)\b/],
  ["red", /\b(red|crimson|maroon)\b/],
  ["orange", /\borange\b/],
  ["yellow", /\b(yellow|gold)\b/],
  ["green", /\bgreen\b/],
  ["blue", /\b(blue|navy|teal)\b/],
  ["purple", /\b(purple|violet)\b/],
  ["pink", /\bpink\b/],
  ["brown", /\b(brown|tan)\b/],
];

const REMOVE = /\b(no|hide|remove|lose|drop|without|ditch|kill|delete|don'?t (do|need|want|show|like|care about)|do not (need|want|show)|get rid of|take (off|away|out)|never|hate|stop showing|enough)\b/;
const ONLY = /\b(only|just|nothing but|all i (need|want|care about)|nothing else)\b/;
const BIGGER = /\b(big|bigger|biggest|large|larger|huge|giant|glasses|squint|can'?t (see|read)|zoom|eyes)\b/;
const SMALLER = /\b(small|smaller|tiny|fit more|more on (the|one) screen|everything|dense|cram)\b/;
const SIMPLER = /\b(simple|simpler|simplify|clean|cleaner|less|clutter|cluttered|fewer|minimal|too much|too busy)\b/;
const TOP = /\b(first|top|up top|front|start with|before|above|most important|lead with|open with)\b/;
const BOTTOM = /\b(last|bottom|end|below|underneath)\b/;

export type Result = { look: Look; reply: string; understood: boolean };

export function tell(look: Look, raw: string): Result {
  const said = raw.toLowerCase().replace(/[’‘]/g, "'").slice(0, 240);
  let next: Look = { ...look, blocks: [...look.blocks] };
  const did: string[] = [];
  let only = false;
  let kept: BlockId[] = [];

  const named = raw.match(/\b(?:[Mm]y name(?: is|['’]s)|[Cc]all me|I am|[Ii]['’]m|[Tt]his is)\s+([A-Z][a-z]{1,13})\b/);
  if (named && !/ing$/.test(named[1])) {
    next.name = named[1];
    did.push(`Hi, ${named[1]}`);
  }

  // "Like Ray's" is a whole copy; a color on its own only changes the paint.
  const copy = FORKS.find((f) => new RegExp(`\\b${f.look.name.toLowerCase()}('?s)?\\b`).test(said));
  if (copy) {
    next = { ...copy.look, es: undefined, name: next.name, blocks: copy.look.blocks.filter((b) => b !== "drops") };
    did.push(`That’s ${copy.look.name}’s. It’s your copy now`);
  } else {
    for (const [id, re] of THEMES) {
      if (!re.test(said)) continue;
      if (id === "red" && /\bread\b/.test(said) && !/\bred\b/.test(said)) continue;
      next.theme = id;
      if (id === "road") next = { ...next, size: 2, blocks: ["today", "route", "okay"] };
      if (id === "ledger") next = { ...next, size: 0 };
      did.push(id === "hub" ? "Lights off" : id === "road" ? "One road sign, coming up" : "New paint");
      break;
    }
  }

  if (BIGGER.test(said) && next.size < 2 && next.theme !== "road") {
    next.size = (/\b(huge|giant|biggest|glasses|can'?t)\b/.test(said) ? 2 : next.size + 1) as Look["size"];
    did.push("Bigger");
  } else if (SMALLER.test(said) && !ONLY.test(said)) {
    next.size = 0;
    did.push("More on the screen");
    if (/\beverything\b/.test(said) && !REMOVE.test(said)) next.blocks = ["goal", "okay", "today", "pipeline", "sent", "people", "route", "stock"];
  }

  for (const clause of said.split(/[.,;!?\n]|\band\b(?! learn)|\bthen\b|\bbut\b|\bplus\b|\bso\b|\bbecause\b/)) {
    if (!clause.trim() || copy) continue;
    let hits = BLOCK_WORDS.filter(([, re]) => re.test(clause)).map(([id]) => id);
    if (/\broad sign\b/.test(clause)) hits = [];
    // "I drive all day" is about where they are, so it means the route and the next stop.
    if (/\b(drive|driving|truck|road)\b/.test(clause) && !/\b(map|route|directions)\b/.test(clause) && hits.length > 0) hits = ["route", "today"];
    if (/\b(sample|purchase) orders?\b/.test(clause)) hits = ["okay"];
    if (ONLY.test(clause)) only = true;
    if (hits.length === 0) continue;

    if (REMOVE.test(clause)) {
      next.blocks = next.blocks.filter((b) => !hits.includes(b));
      did.push(`No more ${list(hits)}`);
    } else if (only) {
      kept = [...kept, ...hits.filter((h) => !kept.includes(h))];
    } else if (BOTTOM.test(clause) && !TOP.test(clause)) {
      next.blocks = [...next.blocks.filter((b) => !hits.includes(b)), ...hits];
      did.push(`${cap(list(hits))} at the bottom`);
    } else {
      next.blocks = [...hits, ...next.blocks.filter((b) => !hits.includes(b))];
      did.push(`${cap(list(hits))} up top`);
    }
  }
  if (only && kept.length > 0) {
    next.blocks = kept;
    did.push(`Just ${list(kept)}`);
  }
  if (SIMPLER.test(said) && next.blocks.length > 2 && kept.length === 0) {
    next.blocks = next.blocks.slice(0, 2);
    did.push("Cleared out");
  }

  if (next.blocks.length === 0) next.blocks = ["today"];

  if (did.length === 0) {
    return { look, understood: false, reply: "That’s past this little demo. On the call I’d ask you a question back. Try “bigger” or “bids first.”" };
  }
  return { look: next, understood: true, reply: `${[...new Set(did)].join(". ")}. Dana’s didn’t change.` };
}
