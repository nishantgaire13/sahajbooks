import { integrations } from "@/lib/content";
import { StackLogo } from "./stack-logos";

/**
 * The software rail under the hero, built the way infisical.com builds its
 * logo row: a fixed grid of slots where logos cross-fade in place — no sideways
 * scrolling. Each slot holds two layers and CSS alternates them on an 8s cycle
 * (half a period apart), so the row always shows one complete set of marks.
 *
 * Six slots fit across on desktop. Below 1024px the grid would need two rows,
 * which reads as a stack rather than a rail, so the mobile layout is a single
 * line instead: one continuous track that drifts left and wraps seamlessly.
 */
export function LogoRail() {
  const half = Math.ceil(integrations.length / 2);

  return (
    <>
      <div className="logo-rail" aria-hidden="true">
        {integrations.map((name, index) => (
          <div className="rail-slot" key={name}>
            <div className="rail-layer rail-layer--a">
              <StackLogo name={name} decorative />
            </div>
            <div className="rail-layer rail-layer--b">
              <StackLogo
                name={integrations[(index + half) % integrations.length]}
                decorative
              />
            </div>
          </div>
        ))}
      </div>

      <div className="logo-marquee" aria-hidden="true">
        <div className="logo-marquee__track">
          {[0, 1].map((group) => (
            <div className="logo-marquee__group" key={group}>
              {integrations.map((name) => (
                <span className="logo-marquee__item" key={`${group}-${name}`}>
                  <StackLogo name={name} decorative />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="sr-only">
        Software SahajBooks works with: {integrations.join(", ")}.
      </p>
    </>
  );
}
