"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type PricingPlan = {
  name: string;
  amount: string;
  unit: string;
  audience: string;
  features: readonly string[];
  popular: boolean;
  cta: string;
};

type Billing = "monthly" | "annual";

function monthlyValue(amount: string) {
  return Number(amount.replace(/[^\d.]/g, ""));
}

function pounds(value: number) {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(
    value,
  );
}

/**
 * Counts the headline figure when the billing switch flips. Short, eased and
 * cancelled on unmount; reduced-motion users get the final number immediately.
 */
function AnimatedPrice({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = from.current;
    if (start === value) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = value;
      setShown(value);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 520);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(Math.round(start + (value - start) * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        from.current = value;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{pounds(shown)}</>;
}

export function PricingPlans({ plans }: { plans: readonly PricingPlan[] }) {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <div className="price-plans">
      <div className="price-plans__bar">
        <div
          className="price-switch"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            aria-pressed={billing === "monthly"}
            className={billing === "monthly" ? "is-active" : undefined}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billing === "annual"}
            className={billing === "annual" ? "is-active" : undefined}
            onClick={() => setBilling("annual")}
          >
            Annual
          </button>
        </div>

        <p className="price-plans__note">
          {billing === "monthly"
            ? "Billed monthly · prices exclude VAT"
            : "Billed once a year · two months free · prices exclude VAT"}
        </p>
      </div>

      <div className="price-plans__grid">
        {plans.map((plan) => {
          const monthly = monthlyValue(plan.amount);
          const annual = Math.round((monthly * 10) / 12);
          const display = billing === "monthly" ? monthly : annual;

          return (
            <article
              key={plan.name}
              className={`price-plan${plan.popular ? " price-plan--popular" : ""}`}
            >
              <div className="price-plan__head">
                <span className="price-plan__name">{plan.name}</span>
                {plan.popular ? (
                  <span className="price-plan__tag">Most popular</span>
                ) : null}
              </div>

              <div className="price-plan__price">
                <span className="price-plan__currency">£</span>
                <span className="price-plan__amount">
                  <AnimatedPrice value={display} />
                </span>
                <span className="price-plan__period">/mo</span>
              </div>

              <p className="price-plan__bill">
                {billing === "monthly"
                  ? "billed monthly + VAT"
                  : `£${pounds(monthly * 10)} billed yearly + VAT`}
              </p>

              <p className="price-plan__audience">{plan.audience}</p>

              <ul className="price-plan__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="price-plan__cta">
                <Link
                  href={`/contact?plan=${plan.name.toLowerCase()}`}
                  className={`btn w-full ${
                    plan.popular ? "btn--primary" : "btn--outline"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>

              <p className="price-plan__fine">No setup fee · cancel any time</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
