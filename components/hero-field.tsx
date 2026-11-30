"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";

/* Deterministic hash so the server and client render the same field. */
function hash(col: number, row: number, salt: number) {
  let x = Math.imul(col + 1, 73856093) ^ Math.imul(row + 1, 19349663);
  x ^= Math.imul(salt, 83492791);
  x ^= x >>> 13;
  x = Math.imul(x, 0x5bd1e995);
  x ^= x >>> 15;
  return (x >>> 0) / 4294967295;
}

const CELL = 44;
const COLS = 44;
const ROWS = 18;

type Cell = { key: string; style: CSSProperties; variant: string; walk: number };

type CustomStyle = CSSProperties & Record<`--${string}`, string>;

function buildField() {
  const cells: Cell[] = [];

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if (hash(col, row, 1) > 0.23) continue;

      const kind = hash(col, row, 2);
      const variant =
        kind < 0.46
          ? "grid"
          : kind < 0.74
            ? "dots"
            : kind < 0.87
              ? "fill"
              : "mark";

      const walkRoll = hash(col, row, 3);
      const walk = walkRoll < 0.16 ? 1 + Math.floor(hash(col, row, 4) * 3) : 0;

      const style: CustomStyle = {
        left: `${col * CELL - CELL / 2}px`,
        top: `${row * CELL}px`,
        "--dur": `${(7 + hash(col, row, 7) * 12).toFixed(2)}s`,
        "--delay": `${(-hash(col, row, 8) * 16).toFixed(2)}s`,
        "--floor": "0.06",
        "--peak": (0.3 + hash(col, row, 9) * 0.4).toFixed(3),
        "--walk-dur": `${(11 + hash(col, row, 10) * 12).toFixed(2)}s`,
        "--walk-delay": `${(-hash(col, row, 11) * 14).toFixed(2)}s`,
      };

      cells.push({ key: `${col}-${row}`, style, variant, walk });
    }
  }

  /* Fixed gradient-pixel clusters echo the Infisical field: a 2x2 block above
     the collage plus a few single crops down the right side. */
  const clusters: Array<[number, number]> = [
    [29, 1],
    [30, 1],
    [29, 2],
    [30, 2],
    [22, 1],
    [16, 12],
    [31, 13],
  ];

  clusters.forEach(([col, row]) => {
    cells.push({
      key: `gradient-${col}-${row}`,
      variant: "gradient",
      walk: 0,
      style: {
        left: `${col * CELL - CELL / 2}px`,
        top: `${row * CELL}px`,
      } as CustomStyle,
    });
  });

  return cells;
}

const WALKS = ["a", "b", "c"] as const;

/* How far a pixel can drift from its resting spot, and the radius in which the
   pointer wakes it up. Only cells inside RADIUS move; everything else stays
   perfectly still. */
const PUSH = 15;
const RADIUS = 190;

type Tracked = { el: HTMLElement; x: number; y: number; push: number };

export function HeroField({
  variant = "left",
}: {
  variant?: "left" | "center";
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const cells = useMemo(buildField, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const wide = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!wide.matches || calm.matches) return;

    const tracked: Tracked[] = Array.from(
      node.querySelectorAll<HTMLElement>(".hero-field__cell"),
    ).map((el) => ({
      el,
      x: el.offsetLeft + CELL / 2,
      y: el.offsetTop + CELL / 2,
      push: 0,
    }));

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let active = false;

    const settle = (item: Tracked) => {
      item.push = 0;
      item.el.style.setProperty("--px", "0px");
      item.el.style.setProperty("--py", "0px");
    };

    const paint = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      if (!active) {
        tracked.forEach((item) => {
          if (item.push !== 0) settle(item);
        });
        return;
      }

      const px = pointerX - rect.left;
      const py = pointerY - rect.top;

      for (const item of tracked) {
        const dx = item.x - px;
        const dy = item.y - py;
        const dist = Math.hypot(dx, dy);
        const wake = dist < RADIUS ? 1 - dist / RADIUS : 0;

        if (Math.abs(wake - item.push) < 0.004) continue;

        if (wake === 0) {
          settle(item);
          continue;
        }

        item.push = wake;
        /* Ease the wake so the push falls off quickly at the edge of the
           radius, and push each pixel gently away from the cursor. */
        const force = PUSH * wake * wake;
        const unit = dist || 1;
        item.el.style.setProperty("--px", `${((dx / unit) * force).toFixed(2)}px`);
        item.el.style.setProperty("--py", `${((dy / unit) * force).toFixed(2)}px`);
      }
    };

    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      active = true;
      queue();
    };

    const onLeave = () => {
      active = false;
      queue();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`hero-field${
        variant === "center" ? " hero-field--center" : ""
      }`}
      data-hero-field
    >
      <div className="hero-field__grid">
        {cells.map((cell) => (
          <span key={cell.key} className="hero-field__cell" style={cell.style}>
            <span
              className={`hero-field__dot hero-field__dot--${cell.variant}${
                cell.walk ? ` is-walk-${WALKS[cell.walk - 1]}` : ""
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
