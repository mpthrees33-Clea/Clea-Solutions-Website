import Image from "next/image";
import Link from "next/link";
import HeroTitle from "@/components/motion/HeroTitle";
import RevealSection from "@/components/motion/RevealSection";
import MissionControlScroll from "@/components/motion/MissionControlScroll";
import JobStory from "@/components/story/JobStory";
import { PILOT_LENGTH, PILOT_PRICE } from "@/data/offer";

export default function Home() {
  return (
    <>
      <section className="section section-hero">
        <div className="container">
          <div style={{ maxWidth: "940px" }}>
            <HeroTitle className="display display-xl">
              One picture of your business. Everyone works from it <em>their own way</em>.
            </HeroTitle>
            <p
              className="fade-up fade-up-d2"
              style={{
                fontSize: "1.2rem",
                lineHeight: 1.6,
                color: "var(--ink-muted)",
                maxWidth: "620px",
                margin: "1.75rem 0 2.5rem",
              }}
            >
              For commercial distributors and their sales teams. Clea connects what you
              already run, and gives each person a screen built around their own day. When
              the day changes, they ask, and the screen changes with it.
            </p>
            <div className="fade-up fade-up-d3" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href="#story" className="btn btn-primary">
                Follow one job
                <span aria-hidden>↓</span>
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Bring one of yours
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* One job, five steps */}
      <section id="story" className="story-section">
        <div className="container">
          <div style={{ maxWidth: "640px" }}>
            <h2 className="display" style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)", marginBottom: "1.1rem" }}>
              Start with one job.
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: "1.1rem", lineHeight: 1.7 }}>
              A library is getting a new floor. Everything on this screen works, so press
              things. The project, the people and the numbers are made up.
            </p>
          </div>
          <JobStory />
        </div>
      </section>

      {/* Running today */}
      <section style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
        <div className="container" style={{ padding: "4rem 1.5rem" }}>
          <RevealSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "3rem",
                alignItems: "center",
              }}
              className="proof-grid"
            >
              <div style={{ maxWidth: "640px" }}>
                <div className="eyebrow" style={{ marginBottom: "1.25rem", display: "inline-flex", alignItems: "center" }}>
                  <span className="dot-mark" />
                  Running today
                </div>
                <h2 className="display" style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", marginBottom: "1rem" }}>
                  Don&rsquo;t take our word for it. <em>Run the pipeline.</em>
                </h2>
                <p style={{ color: "var(--ink-muted)", fontSize: "1rem", lineHeight: 1.65 }}>
                  The parts we&rsquo;re allowed to show run live on this site — the rest is
                  documented as sanitized architecture. Feed the PO pipeline a sample
                  purchase order and watch every validation gate fire.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", alignItems: "flex-start" }}>
                <Link href="/po-idp" className="btn btn-accent">
                  Run the PO demo
                  <span aria-hidden>→</span>
                </Link>
                <Link href="/work" className="btn-link">
                  Browse everything we&rsquo;ve built
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </RevealSection>
          <hr className="rule" style={{ margin: "3.5rem 0" }} />
          <RevealSection targets=".stats-grid > div">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "2rem",
              }}
              className="stats-grid"
            >
              <Stat figure="0" suffix="" label="customer documents processed on this website. A pilot runs in your tenant" />
              <Stat figure="100" suffix="%" label="of AI outputs traced to the exact source text, or flagged for a person" />
              <Stat figure="7" suffix="" label="independent validation layers between a document and your books" />
              <Stat figure="60" prefix="<" suffix="sec" label="to turn a purchase order PDF into a validated, double-checked order" />
            </div>
          </RevealSection>
        </div>
        <style>{`
          @media (max-width: 720px) {
            .proof-grid { grid-template-columns: 1fr !important; }
            .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 2rem 1.5rem !important; }
          }
        `}</style>
      </section>

      {/* What holds it up */}
      <section className="section" id="thesis">
        <div className="container">
          <RevealSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(180px, 220px) 1fr",
                gap: "3rem",
                alignItems: "start",
              }}
              className="thesis-grid"
            >
              <div>
                <div className="eyebrow" style={{ display: "inline-flex", alignItems: "center" }}>
                  <span className="dot-mark" />
                  What holds it up
                </div>
              </div>
              <div style={{ maxWidth: "720px" }}>
                <h2 className="display" style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)", marginBottom: "1.5rem" }}>
                  The model is <em>10%</em> of the system.
                </h2>
                <p style={{ color: "var(--ink-muted)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  A raw language model will always give you an answer — even when it&rsquo;s
                  making one up. That&rsquo;s fine for brainstorming and fatal for orders,
                  quotes, and customer email. What separates a demo from production is
                  everything wrapped around the model: content gates, per-field source
                  grounding, deterministic math, scoped tool permissions, governed
                  memory, escalation paths, and a control plane that watches all of it.
                </p>
                <p style={{ fontSize: "1.1rem", lineHeight: 1.7 }}>
                  That other 90% is what we build.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
        <style>{`
          @media (max-width: 720px) {
            .thesis-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          }
        `}</style>
      </section>

      <hr className="rule" />

      {/* Mission Control — pinned scrubbed centerpiece */}
      <div id="mission-control">
        <MissionControlScroll />
      </div>

      <hr className="rule" />

      {/* How the pieces connect */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div style={{ marginBottom: "4rem", maxWidth: "720px" }}>
              <div className="eyebrow" style={{ marginBottom: "1.25rem", display: "inline-flex", alignItems: "center" }}>
                <span className="dot-mark" />
                One platform, not point solutions
              </div>
              <h2 className="display" style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.75rem)" }}>
                Every system feeds the next.
              </h2>
            </div>
          </RevealSection>

          <RevealSection targets=".connect-row">
            <div style={{ display: "grid", gap: "0" }}>
              <ConnectRow
                num="A"
                title="Documents in → orders out."
                body="PO Intake reads inbound purchase orders, grounds every field to the source document across seven validation layers, and hands validated orders to the Quotes Hub and the customer-service system. No reconciled math, no order."
                href="/po-idp"
                link="PO IDP case study + live demo"
              />
              <ConnectRow
                num="B"
                title="A voice, not a chatbot."
                body="An on-prem fine-tune trained on years of real sent email drafts replies that sound like the author. It powers the drafting agents inside Sales Hub and Quotes Hub — the tone model stays isolated from the data model."
                href="/email-voice"
                link="Email fine-tune case study"
              />
              <ConnectRow
                num="C"
                title="Orchestrated and observed."
                body="Mission Control governs every agent across every platform: its prompt, its memory bindings, its tool permissions, its run history. Azure AI backed, Microsoft Entra ID secured, one pane of glass."
                href="/mission-control"
                link="Explore the interactive replica"
              />
            </div>
          </RevealSection>
        </div>
      </section>

      <hr className="rule" />

      {/* Security answers */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div className="eyebrow" style={{ marginBottom: "1.25rem", display: "inline-flex", alignItems: "center" }}>
              <span className="dot-mark" />
              Before a security review
            </div>
            <h2
              className="display"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                maxWidth: "740px",
                marginBottom: "2.5rem",
              }}
            >
              Four answers, with no <em>certificate</em> implied.
            </h2>
          </RevealSection>
          <RevealSection targets=".grid-2 > div">
            <div className="grid-2">
              {SECURITY_ANSWERS.map((item) => (
                <div key={item.q} className="panel" style={{ padding: "1.5rem 1.75rem" }}>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "0.65rem" }}>{item.q}</h3>
                  <p style={{ color: "var(--ink-muted)", lineHeight: 1.65, fontSize: "0.95rem", margin: 0 }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <hr className="rule" />

      {/* Founder */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(180px, 220px) 1fr",
                gap: "3rem",
                alignItems: "start",
              }}
              className="founder-grid"
            >
              <div>
                <div className="eyebrow" style={{ display: "inline-flex", alignItems: "center" }}>
                  <span className="dot-mark" />
                  Who you&rsquo;ll work with
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "240px 1fr",
                  gap: "2.5rem",
                  alignItems: "start",
                  maxWidth: "980px",
                }}
                className="founder-inner"
              >
                <Image
                  src="/colton.jpg"
                  alt="Colton, founder of Clea Solutions"
                  width={474}
                  height={474}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    border: "1px solid var(--rule)",
                  }}
                />
                <div style={{ maxWidth: "720px" }}>
                  <h2
                    className="display"
                    style={{
                      fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    You&rsquo;ll work with me, not a team of <em>subcontractors.</em>
                  </h2>
                  <p style={{ color: "var(--ink-muted)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                    I&rsquo;m Colton, the founder of Clea Solutions. I spent six years as an
                    architectural sales rep for a commercial distributor before I ever built
                    software. I don&rsquo;t come from a development background, and that&rsquo;s the point.
                    I&rsquo;ve lived the problems these systems solve: the purchase orders keyed in
                    by hand, the inbox that never empties, the quote that has to be right the
                    first time.
                  </p>
                  <p style={{ color: "var(--ink-muted)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                    So I spent the last year learning to build the fix myself, relentlessly.
                    Today I design and run the agent infrastructure — orchestration, evals,
                    guardrails, observability — behind a commercial distributor&rsquo;s sales,
                    quoting, and customer-service platforms. Every case study on this
                    site was built, deployed, and is maintained by me. When you call, you talk to the
                    person who understands your day-to-day because I&rsquo;ve lived it, and who
                    also writes the code.
                  </p>
                  <Link href="/contact" className="btn-link">
                    {`See the ${PILOT_PRICE} pilot`}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
        <style>{`
          @media (max-width: 720px) {
            .founder-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
            .founder-inner { grid-template-columns: 1fr !important; gap: 2rem !important; }
            .founder-inner img { max-width: 280px; }
          }
        `}</style>
      </section>

      <hr className="rule" />

      {/* The offer */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div style={{ maxWidth: "720px" }}>
              <h2 className="display" style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)", marginBottom: "1.25rem" }}>
                Bring one job. We&rsquo;ll build it with your team.
              </h2>
              <p style={{ color: "var(--ink-muted)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                {`Start with a free 30-minute call about a job that’s open right now. If it’s a fit, the pilot is ${PILOT_PRICE} and takes ${PILOT_LENGTH}. It runs in your tenant, on your documents, and you own what gets built.`}
              </p>
              <Link href="/contact" className="btn btn-primary">
                Set up the call
                <span aria-hidden>→</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

const SECURITY_ANSWERS = [
  {
    q: "Where does a prompt live?",
    a: "In your tenant, with the agent that uses it. This website never receives your customer documents, quotes, or purchase orders.",
  },
  {
    q: "Who can turn an agent off?",
    a: "You can. External actions are draft-only: the agent does not send mail, and it does not promote its own CRM write. Remove the tool scope and that call stops.",
  },
  {
    q: "What is in a run log?",
    a: "Which agent ran, which tool it called, the outcome, and whether a person took over. Enough to reconstruct the run. This is not a signed, immutable audit product.",
  },
  {
    q: "Do you have SOC 2?",
    a: "No. A written agreement covers the engagement. The pilot runs in your tenant, so your existing controls still wrap it.",
  },
];

function Stat({
  figure,
  label,
  prefix,
  suffix,
}: {
  figure: string;
  label: string;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div>
      <div className="stat-figure">
        {prefix && <span style={{ fontSize: "0.55em", color: "var(--ink-muted)", marginRight: "0.05em" }}>{prefix}</span>}
        <em>{figure}</em>
        {suffix && <span style={{ fontSize: "0.55em", color: "var(--ink-muted)", marginLeft: "0.05em" }}>{suffix}</span>}
      </div>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function ConnectRow({
  num,
  title,
  body,
  href,
  link,
}: {
  num: string;
  title: string;
  body: string;
  href: string;
  link: string;
}) {
  return (
    <div
      className="connect-row"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(180px, 220px) 1fr",
        gap: "3rem",
        alignItems: "start",
        padding: "2.5rem 0",
        borderTop: "1px solid var(--rule)",
      }}
    >
      <div className="mono" style={{ fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.14em", paddingTop: "0.4rem" }}>
        {num} —
      </div>
      <div style={{ maxWidth: "720px" }}>
        <h3 className="display" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)", marginBottom: "0.85rem" }}>
          {title}
        </h3>
        <p style={{ color: "var(--ink-muted)", fontSize: "1rem", lineHeight: 1.7, marginBottom: "1rem" }}>{body}</p>
        <Link href={href} className="btn-link" style={{ fontSize: "0.92rem" }}>
          {link}
          <span aria-hidden>→</span>
        </Link>
      </div>
      <style>{`
        @media (max-width: 720px) {
          .connect-row { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </div>
  );
}
