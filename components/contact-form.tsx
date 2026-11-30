"use client";

import { useActionState, useState } from "react";

import { submitContact, type ContactState } from "@/app/contact/actions";
import { Icon } from "@/components/icons";

type Option = { value: string; label: string };

const initialState: ContactState = { status: "idle" };

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-[12.5px] leading-snug text-[#a4231d]">
      {message}
    </p>
  );
}

function WindowBar({ status }: { status: string }) {
  return (
    <div className="enquiry__bar">
      <span className="enquiry__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="enquiry__crumb">
        <span>sahajbooks</span>
        <em>/</em>
        <b>new enquiry</b>
      </span>
      <span className="enquiry__status">{status}</span>
    </div>
  );
}

function Rail() {
  return (
    <aside className="enquiry__rail">
      <div className="enquiry__rail-head">
        <span className="enquiry__rail-mark" aria-hidden="true">
          S
        </span>
        <span>
          <b>Enquiry</b>
          <em>ACCA team</em>
        </span>
      </div>

      <ol className="enquiry__steps">
        <li className="is-done">
          <span>01</span>
          <b>Your details</b>
          <em>Name and email</em>
        </li>
        <li>
          <span>02</span>
          <b>Your business</b>
          <em>Company and phone</em>
        </li>
        <li>
          <span>03</span>
          <b>What you need</b>
          <em>Service and message</em>
        </li>
        <li>
          <span>04</span>
          <b>Send</b>
          <em>Reply in 1 working day</em>
        </li>
      </ol>

      <div className="enquiry__rail-note">
        <Icon name="clock" size={14} />
        <p>Reply within one working day</p>
        <em>Mon–Fri · 9–5 GMT</em>
      </div>

      <p className="enquiry__rail-secure">
        <Icon name="shield" size={12} />
        Encrypted in transit
      </p>
    </aside>
  );
}

export function ContactForm({
  serviceOptions,
  defaultService = "",
}: {
  serviceOptions: readonly Option[];
  defaultService?: string;
}) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const [showForm, setShowForm] = useState(true);

  const values = state.status === "error" ? (state.values ?? {}) : {};
  const fieldErrors =
    state.status === "error" ? (state.fieldErrors ?? {}) : {};

  if (state.status === "success" && showForm) {
    return (
      <div className="enquiry">
        <WindowBar status="Received" />
        <div className="enquiry__body">
          <Rail />
          <div className="enquiry__main">
            <div className="enquiry__result">
              <span className="enquiry__result-icon" aria-hidden="true">
                <Icon name="check" size={18} strokeWidth={2.2} />
              </span>
              <p className="enquiry__eyebrow">Message received</p>
              <h3>Thank you — that is with us.</h3>
              <p className="enquiry__result-body">{state.message}</p>

              <div className="enquiry__result-actions">
                <a
                  href="tel:+9779847296992"
                  className="btn btn--primary btn--sm"
                >
                  Call the team
                </a>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn--outline btn--sm"
                >
                  Send another message
                </button>
              </div>

              <p className="enquiry__fine">
                Prefer email? Reply to our confirmation and it reaches the same
                accountant.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (state.status === "fallback" && showForm) {
    return (
      <div className="enquiry">
        <WindowBar status="Action needed" />
        <div className="enquiry__body">
          <Rail />
          <div className="enquiry__main">
            <div className="enquiry__result">
              <span className="enquiry__result-icon" aria-hidden="true">
                <Icon name="mail" size={18} strokeWidth={1.8} />
              </span>
              <p className="enquiry__eyebrow">One more step</p>
              <h3>Send it by email instead.</h3>
              <p className="enquiry__result-body">{state.message}</p>

              <div className="enquiry__result-actions">
                <a href={state.mailto} className="btn btn--primary btn--sm">
                  Open email draft
                </a>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn--outline btn--sm"
                >
                  Back to form
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={() => setShowForm(true)}
      noValidate
      className="enquiry"
    >
      <WindowBar
        status={pending ? "Sending" : state.status === "error" ? "Check fields" : "Draft"}
      />

      <div className="enquiry__body">
        <Rail />

        <div className="enquiry__main">
          <div className="enquiry__head">
            <p className="enquiry__eyebrow">New enquiry</p>
            <h3>Tell us what you need.</h3>
            <p>A few details now saves a round of emails later.</p>
          </div>

          {state.status === "error" ? (
            <div role="alert" className="enquiry__error">
              {state.message}
            </div>
          ) : null}

          <section className="enquiry__panel">
            <div className="enquiry__panel-head">
              <span className="enquiry__panel-num">01</span>
              <div>
                <h4>Your details</h4>
                <p>So we know who we are replying to.</p>
              </div>
              <span className="enquiry__req">Required</span>
            </div>

            <div className="enquiry__grid">
              <div>
                <label htmlFor="name" className="field-label">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  defaultValue={values.name ?? ""}
                  aria-invalid={fieldErrors.name ? "true" : undefined}
                  className="field"
                  placeholder="Jane Whitfield"
                />
                <FieldError message={fieldErrors.name} />
              </div>

              <div>
                <label htmlFor="email" className="field-label">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                  defaultValue={values.email ?? ""}
                  aria-invalid={fieldErrors.email ? "true" : undefined}
                  className="field"
                  placeholder="you@company.co.uk"
                />
                <FieldError message={fieldErrors.email} />
              </div>

              <div>
                <label htmlFor="phone" className="field-label">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  defaultValue={values.phone ?? ""}
                  aria-invalid={fieldErrors.phone ? "true" : undefined}
                  className="field"
                  placeholder="+44 7700 900000"
                />
                <FieldError message={fieldErrors.phone} />
              </div>

              <div>
                <label htmlFor="company" className="field-label">
                  Business name
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={160}
                  defaultValue={values.company ?? ""}
                  aria-invalid={fieldErrors.company ? "true" : undefined}
                  className="field"
                  placeholder="Whitfield Electrical Ltd"
                />
                <FieldError message={fieldErrors.company} />
              </div>
            </div>
          </section>

          <section className="enquiry__panel">
            <div className="enquiry__panel-head">
              <span className="enquiry__panel-num">02</span>
              <div>
                <h4>What you need</h4>
                <p>The shape of the work and the deadlines ahead.</p>
              </div>
              <span className="enquiry__req enquiry__req--soft">Optional</span>
            </div>

            <div className="enquiry__field">
              <label htmlFor="service" className="field-label">
                Service required
              </label>
              <select
                id="service"
                name="service"
                className="field"
                defaultValue={values.service ?? defaultService}
              >
                <option value="">Select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
                <option value="Multiple services">Multiple services</option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>

            <div className="enquiry__field">
              <label htmlFor="message" className="field-label">
                How can we help? <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                maxLength={4000}
                defaultValue={values.message ?? ""}
                aria-invalid={fieldErrors.message ? "true" : undefined}
                className="field resize-y"
                placeholder="Your business, your software, and the deadlines you have coming up."
              />
              <FieldError message={fieldErrors.message} />
            </div>
          </section>

          {/* Honeypot: hidden from people, attractive to bots. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="enquiry__consent">
            <label
              htmlFor="consent"
              className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
            >
              <input
                id="consent"
                name="consent"
                type="checkbox"
                className="mt-[3px] h-3.5 w-3.5 shrink-0 accent-[#2f7d4f]"
                aria-invalid={fieldErrors.consent ? "true" : undefined}
              />
              <span>
                I agree to be contacted about this enquiry. Details are handled
                in line with the{" "}
                <a href="/privacy" className="enquiry__link">
                  privacy policy
                </a>
                .
              </span>
            </label>
            <FieldError message={fieldErrors.consent} />
          </div>

          <div className="enquiry__foot">
            <p>
              <Icon name="shield" size={12} />
              Your details stay private and are never shared
            </p>
            <button
              type="submit"
              disabled={pending}
              className="btn btn--primary shrink-0 disabled:pointer-events-none disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send message"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
