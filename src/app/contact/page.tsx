import type { Metadata } from "next";
import Link from "next/link";
import StartForm from "@/components/StartForm";
import c from "@/components/case.module.css";
import { PILOT_LENGTH, PILOT_PRICE, PILOT_STEPS } from "@/data/offer";

export const metadata: Metadata = {
  title: "Set up a call · Clea Solutions",
  description: `A free 30-minute call about one of your outside reps. If it's a fit, the pilot is ${PILOT_PRICE} and takes ${PILOT_LENGTH}.`,
};

export default function Contact() {
  return (
    <>
      <section className={c.sec} style={{ paddingTop: "4.5rem" }}>
        <div className={`${c.wrap} ${c.call}`}>
          <div>
            <h1 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}>
              Tell me about one of your reps.
            </h1>
            <p className={c.lead}>
              What sends them back to a laptop at the end of the day? That’s where we start. Thirty minutes, free.
            </p>
            <p className={c.lead}>
              If you haven’t seen it yet,{" "}
              <Link href="/#hub" className="btn-link">
                try a rep’s Tuesday
              </Link>{" "}
              first.
            </p>
            <p className={c.lead}>I read every message myself and write back within two business days, usually sooner.</p>
          </div>
          <StartForm />
        </div>
      </section>
      <section className={c.sec}>
        <div className={c.wrap}>
          <h2>
            {PILOT_LENGTH[0].toUpperCase() + PILOT_LENGTH.slice(1)}. One rep. {PILOT_PRICE}.
          </h2>
          <ol className={c.weeks}>
            {PILOT_STEPS.map((x) => (
              <li key={x.when}>
                <span>{x.when}</span>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ol>
          <p className={c.lead}>That&rsquo;s the whole price. There&rsquo;s no retainer unless you ask for one later.</p>
        </div>
      </section>
    </>
  );
}
