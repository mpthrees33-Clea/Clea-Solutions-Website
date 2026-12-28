/** The offer. Change the price or the length here and the site follows. */
export const PILOT_PRICE = "$12,000";
export const PILOT_LENGTH = "two weeks";

/** What the pilot includes. Ten working days, one rep's Sales Hub, and a second rep using their own copy. */
export const PILOT_STEPS = [
  {
    when: "Before you pay anything",
    title: "We talk for 30 minutes",
    body: "Tell me which rep you’d start with and what keeps them at a desk. If this isn’t a fit, I’ll say so and you’ve lost half an hour.",
  },
  {
    when: "Days 1 to 3",
    title: "I follow that rep around",
    body: "I sit in on the calls and write down everything that sends them back to a laptop.",
  },
  {
    when: "Days 4 to 7",
    title: "I set up their Sales Hub",
    body: "On your data, inside your own cloud account. Their month, their day, and the chore that eats the most of it.",
  },
  {
    when: "Days 8 and 9",
    title: "A second rep gets a copy",
    body: "They change what they want. That’s when you find out if it spreads.",
  },
  {
    when: "Day 10",
    title: "You see the score",
    body: "What it got right, what it missed, and what I’d do next. You own the code and the setup. You can stop right there.",
  },
];

export const QUESTIONS = [
  {
    q: "Do we have to replace our ERP?",
    a: "No. It stays where it is and it stays in charge. What I build connects to it.",
  },
  {
    q: "Where does our data go?",
    a: "Nowhere new. The pilot runs inside your own cloud account, what your IT team calls your tenant. This website never sees your documents.",
  },
  {
    q: "Can it email a customer by itself?",
    a: "Only the kinds of email a rep has switched on, like checking on a sample. Everything else waits as a draft, and you can switch any of it off.",
  },
  {
    q: "You’re one person. What if something happens to you?",
    a: "You should ask that. It runs in your systems, and you own the code and the setup, so you’re never locked out of your own tools.",
  },
  {
    q: "Do you have SOC 2?",
    a: "No. We sign a written agreement, and because the pilot runs inside your tenant, your own controls still apply.",
  },
  {
    q: "What happens after two weeks?",
    a: "You decide. Stop, and you keep what I built. Keep going, and you’ll have a fixed price for the next piece before any work starts.",
  },
];
