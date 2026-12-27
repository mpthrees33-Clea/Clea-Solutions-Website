"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { JOB, STEPS } from "@/data/story";
import { STAGES, sampleCount, useStory, type StoryState } from "./stages";
import s from "./story.module.css";

/**
 * One job, five steps. On wide screens the job stays put while the steps scroll
 * past it; on phones each step carries its own copy. Both share one state, so a
 * choice made in one step shows up in the rest. Everything here is scripted
 * sample data: no model call, no network request.
 */
export default function JobStory() {
  const { state, update } = useStory();
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    steps.current.forEach((el) => el && seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const goTo = (i: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    steps.current[i]?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  };

  const Active = STAGES[active];

  return (
    <div className={s.story}>
      <ol className={s.steps}>
        {STEPS.map((step, i) => {
          const Stage = STAGES[i];
          return (
            <li
              key={step.id}
              ref={(el) => {
                steps.current[i] = el;
              }}
              data-step={i}
              data-active={active === i || undefined}
              className={s.step}
            >
              <h3 className="display">{step.title}</h3>
              <p>{step.body}</p>
              <p className={s.status}>
                {step.status}
                {step.link && (
                  <Link href={step.link.href} className="btn-link">
                    {step.link.label} <span aria-hidden>→</span>
                  </Link>
                )}
              </p>
              <div className={s.inline}>
                <Frame state={state}>
                  <Stage state={state} update={update} />
                </Frame>
              </div>
            </li>
          );
        })}
      </ol>
      <div className={s.side}>
        <div className={s.sticky}>
          <Frame state={state}>
            <div key={active} className={s.swap}>
              <Active state={state} update={update} />
            </div>
          </Frame>
          <nav className={s.dots} aria-label="Steps in this story">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                type="button"
                aria-label={`Step ${i + 1}: ${step.title.replace("\n", " ")}`}
                aria-current={active === i ? "step" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}

function Frame({ state, children }: { state: StoryState; children: React.ReactNode }) {
  return (
    <div className={s.frame}>
      <div className={s.head}>
        <div>
          <b>{JOB.name}</b>
          <span>{JOB.detail}</span>
        </div>
        <dl>
          <div>
            <dt>Quote</dt>
            <dd>{JOB.quote}</dd>
          </div>
          <div>
            <dt>Samples</dt>
            <dd key={sampleCount(state)} className={s.bump}>
              {sampleCount(state)}
            </dd>
          </div>
        </dl>
      </div>
      <div className={s.body}>{children}</div>
    </div>
  );
}
