import Link from "next/link";

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

function LedgerIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 2.75h6.6L15 6.15v11.1H5z" />
      <path d="M11.4 2.75v3.5H15" />
      <path d="M7.6 9h4.8M7.6 11.8h4.8M7.6 14.6h3" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.4l5.8 2v4.9c0 3.7-2.6 6.4-5.8 8.3-3.2-1.9-5.8-4.6-5.8-8.3V4.4z" />
      <path d="M7.2 9.6l2 2 3.7-3.9" />
    </svg>
  );
}

function FiledIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10.2L16.8 4l-5.6 13-1.9-5.6z" />
      <path d="M9.3 11.4L16.8 4" />
    </svg>
  );
}

const points = [
  {
    icon: <LedgerIcon />,
    title: "Records kept current",
    body: "Bank feeds reconciled monthly and receipts chased, so every entry is coded before a return is even due.",
    short: "Bank feeds reconciled and receipts chased every month.",
  },
  {
    icon: <ShieldCheckIcon />,
    title: "Reviewed by an ACCA team",
    body: "Each return is prepared, checked and signed off internally. Nothing goes to HMRC on a single pair of eyes.",
    short: "Prepared, checked and signed off before anything is filed.",
  },
  {
    icon: <FiledIcon />,
    title: "Filed ahead of HMRC",
    body: "Submitted through MTD-compatible software with the HMRC receipt stored in your client folder for your records.",
    short: "Filed through MTD with the HMRC receipt saved for you.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export function ComplianceFlow() {
  return (
    <section
      className="vault home-mobile-hide"
      id="compliance"
      aria-labelledby="vault-title"
    >
      <span aria-hidden="true" className="grain-layer grain-layer--dark" />

      <div className="shell vault__inner">
        <div className="vault__head">
          <h2 id="vault-title" className="vault__title">
            <span>Compliance, handled.</span>
            <span className="vault__title-muted">
              Every return tracked, reviewed and filed early.
            </span>
          </h2>
          <Link href="/services" className="btn btn--on-dark btn--sm vault__cta">
            See how it works
          </Link>
        </div>

        <p className="sr-only">
          Live compliance status: records reconciled, return reviewed by an ACCA
          accountant, then filed with HMRC ahead of the deadline.
        </p>

        <div className="flow">
          {/* records card ------------------------------------------------- */}
          <div className="flow__card">
            <div className="flow__card-bar">
              <span className="flow__card-title">
                <span className="flow__hash">#</span> compliance
              </span>
              <span className="flow__card-status">In review</span>
            </div>

            <div className="flow__card-main">
              <div className="flow__card-top">
                <div>
                  <p className="flow__card-label">
                    VAT return <span>·</span> Q4 2025–26
                  </p>
                  <p className="flow__card-amount">
                    £8,660<span>.00</span>
                  </p>
                  <p className="flow__card-sub">
                    Output £12,480 <span>−</span> Input £3,820
                  </p>
                </div>
                <span className="flow__period">Due 7 Feb</span>
              </div>

              <div className="flow__meter" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <ul className="flow__rows">
                <li>
                  <span className="flow__tick" aria-hidden="true">
                    ✓
                  </span>
                  <span>Bank feed reconciled</span>
                  <span className="flow__row-meta">2 min</span>
                </li>
                <li>
                  <span className="flow__tick" aria-hidden="true">
                    ✓
                  </span>
                  <span>148 invoices coded</span>
                  <span className="flow__row-meta">6 min</span>
                </li>
                <li>
                  <span className="flow__tick" aria-hidden="true">
                    ✓
                  </span>
                  <span>Purchase receipts matched</span>
                  <span className="flow__row-meta">11 min</span>
                </li>
              </ul>
            </div>

            <div className="flow__card-foot">
              <span className="flow__status" aria-hidden="true">
                <span>Records current</span>
                <span>ACCA review complete</span>
                <span>Filed with HMRC · 6 days early</span>
              </span>
              <span className="flow__ref">REF 4117 2290</span>
            </div>

            <span aria-hidden="true" className="flow__scan" />
          </div>

          {/* pipeline ---------------------------------------------------- */}
          <div className="flow__pipe" aria-hidden="true">
            <span className="flow__link flow__link--a">
              <span className="flow__pulse" />
            </span>

            <div className="flow__node">
              <span className="flow__node-icon">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="7" r="3" />
                  <path d="M4.2 16.4c.7-3 3-4.6 5.8-4.6s5.1 1.6 5.8 4.6" />
                </svg>
              </span>
              <span className="flow__node-copy">
                <span className="flow__node-name">ACCA review</span>
                <span className="flow__node-sub">Two-step check</span>
              </span>
              <span className="flow__node-check">✓</span>
            </div>

            <span className="flow__link flow__link--b">
              <span className="flow__check">✓</span>
              <span className="flow__check-label">reviewed</span>
              <span className="flow__pulse" />
            </span>

            <div className="flow__node">
              <span className="flow__node-icon">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 3.2h10v13.6H5z" />
                  <path d="M7.6 7h4.8M7.6 10h4.8M7.6 13h3" />
                </svg>
              </span>
              <span className="flow__node-copy">
                <span className="flow__node-name">Filed with HMRC</span>
                <span className="flow__node-sub">MTD receipt saved</span>
              </span>
              <span className="flow__node-check">✓</span>
            </div>
          </div>
        </div>

        {/* feature row --------------------------------------------------- */}
        <ul className="vault__points">
          {points.map((point) => (
            <li key={point.title} className="vault-point">
              <div className="vault-point__head">
                <span className="vault-point__icon" aria-hidden="true">
                  {point.icon}
                </span>
                <span className="vault-point__title">{point.title}</span>
              </div>
              <p className="vault-point__body">
                <span className="vault-point__body--long">{point.body}</span>
                <span className="vault-point__body--short">{point.short}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
