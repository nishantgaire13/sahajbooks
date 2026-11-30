import { integrations } from "@/lib/content";
import { StackLogo } from "./stack-logos";

/**
 * The software rail under the hero, built the way infisical.com builds its
 * logo row: a fixed grid of slots where logos cross-fade in place — no sideways
 * scrolling. Each slot holds two layers and CSS alternates them on an 8s cycle
 * (half a period apart), so the row always shows one complete set of marks.
 *
 * Six slots fit on desktop; below 1024px the grid drops to three columns and
 * hides the second half of the slots, so the visible three cycle through the
 * whole set. Every slot fades to the brand three places along, which keeps the
 * visible set unique at every moment.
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

      <p className="sr-only">
        Software SahajBooks works with: {integrations.join(", ")}.
      </p>
    </>
  );
}
