import type { ReactNode } from "react";

import { PageHero } from "@/components/page-hero";

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: ReactNode;
  updated: string;
  intro: string;
  sections: readonly { id: string; heading: string; body: ReactNode }[];
}) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: eyebrow },
        ]}
        eyebrow={eyebrow}
        title={title}
        body={intro}
      >
        <p className="mono mt-6 text-[10px] uppercase tracking-[0.1em] text-faint">
          Last updated {updated}
        </p>
      </PageHero>

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                On this page
              </p>
              <nav aria-label="On this page" className="legal-toc mt-3">
                <ol className="space-y-2">
                  {sections.map((section, index) => (
                    <li key={section.id} className="flex gap-2.5">
                      <span className="mono text-[10px] leading-relaxed text-line-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${section.id}`}
                        className="text-[12.5px] leading-relaxed text-muted transition-colors hover:text-ink"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <div className="border-t border-line-2">
              {sections.map((section, index) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-line py-7 first:pt-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-[10px] text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-[17px] font-medium tracking-[-0.02em]">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="prose-sahaj mt-3 pl-[26px]">{section.body}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
