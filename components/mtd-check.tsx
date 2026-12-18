"use client";

import { useState } from "react";
import Link from "next/link";

import { mtdQuestions } from "@/lib/content";

type Answer = "yes" | "no";

const questions = mtdQuestions;

export function MtdCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const total = questions.length;
  const done = step >= total;

  const answer = (value: Answer) => {
    setAnswers((current) => ({ ...current, [step]: value }));
    setStep((current) => current + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const ukResident = answers[0] === "yes";
  const overThreshold = answers[4] === "yes";
  const propertyIncome =
    answers[1] === "yes" || answers[2] === "yes" || answers[3] === "yes";

  const outcome = !ukResident
    ? {
        tone: "neutral" as const,
        label: "Probably not in scope",
        headline: "MTD for Income Tax is unlikely to apply",
        body: "The regime covers UK residents with qualifying income above the threshold. If your residency or income position is mixed, it is worth a short call before you rule it out.",
      }
    : overThreshold && propertyIncome
      ? {
          tone: "brand" as const,
          label: "Likely in scope",
          headline: "You are likely to need MTD for Income Tax",
          body: "From April 2026, individuals with qualifying income over £60,000 must keep digital records and submit quarterly updates. We can set up the software and run the four submissions a year for £100 + VAT per quarter.",
        }
      : overThreshold
        ? {
            tone: "brand" as const,
            label: "Check your income mix",
            headline: "Your income may bring you into MTD",
            body: "Qualifying income above £60,000 counts towards the threshold, including self-employment and property income. Tell us where your income comes from and we will confirm whether you need quarterly submissions.",
          }
        : {
            tone: "neutral" as const,
            label: "Not required yet",
            headline: "You are below the £60,000 threshold",
            body: "You do not need MTD for Income Tax from April 2026. The threshold drops to £50,000 in April 2027 and £30,000 in April 2028, so it is worth reviewing each year.",
          };

  return (
    <div className="border border-line-2 bg-paper">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-paper-2 px-5 py-3">
        <span className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
          MTD eligibility check
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
          {done ? "Complete" : `${String(Math.min(step + 1, total)).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
        </span>
      </div>

      <div className="h-[3px] w-full bg-line" aria-hidden="true">
        <div
          className="h-full bg-brand transition-[width] duration-300"
          style={{ width: `${Math.round((Math.min(step, total) / total) * 100)}%` }}
        />
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-8" aria-live="polite">
        {!done ? (
          <>
            <p className="mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Question {step + 1}
            </p>
            <h3 className="mt-2 text-[19px] font-medium leading-snug tracking-[-0.02em] sm:text-[21px]">
              {questions[step]}
            </h3>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => answer("yes")}
                className="btn btn--primary min-w-[96px]"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => answer("no")}
                className="btn btn--outline min-w-[96px]"
              >
                No
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="mono -my-2.5 py-2.5 text-[10px] uppercase tracking-[0.08em] text-faint transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                ‹ Back
              </button>
              <span className="mono text-[10px] uppercase tracking-[0.08em] text-faint">
                No personal data collected
              </span>
            </div>
          </>
        ) : (
          <>
            <span
              className={`chip ${outcome.tone === "brand" ? "chip--brand" : "chip--neutral"}`}
            >
              {outcome.label}
            </span>
            <h3 className="mt-4 text-[19px] font-medium leading-snug tracking-[-0.02em] sm:text-[21px]">
              {outcome.headline}
            </h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              {outcome.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-line pt-5">
              <Link href="/contact" className="btn btn--primary btn--sm">
                Talk to an accountant
              </Link>
              <button
                type="button"
                onClick={reset}
                className="btn btn--outline btn--sm"
              >
                Start again
              </button>
            </div>

            <p className="mono mt-4 text-[9.5px] uppercase leading-relaxed tracking-[0.06em] text-faint">
              Guidance only · Based on the April 2026 £60,000 threshold · Not
              tax advice
            </p>
          </>
        )}
      </div>
    </div>
  );
}
