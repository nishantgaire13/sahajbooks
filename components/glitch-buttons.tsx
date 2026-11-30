"use client";

import { useEffect } from "react";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "#$%&*/<>=+?";

function randomGlyph(character: string) {
  if (character >= "0" && character <= "9") {
    return DIGITS[Math.floor(Math.random() * DIGITS.length)];
  }

  const isLetter = /[a-z]/i.test(character);

  if (!isLetter) {
    return character;
  }

  if (Math.random() < 0.3) {
    return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  }

  const set = character === character.toUpperCase() ? UPPER : LOWER;
  return set[Math.floor(Math.random() * set.length)];
}

function labelNode(element: HTMLElement) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue?.trim()) {
        return NodeFilter.FILTER_REJECT;
      }

      const parent = node.parentElement;

      if (!parent || parent.closest("[aria-hidden='true'], .sr-only")) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    },
  });

  return walker.nextNode() as Text | null;
}

function glitch(element: HTMLElement) {
  if (element.dataset.glitching === "1") {
    return;
  }

  const found = labelNode(element);

  if (!found || !/[a-z0-9]/i.test(found.data)) {
    return;
  }

  const node = found;
  const original = node.data;
  const characters = original.split("");
  const thresholds = characters.map(() => 0.55 + Math.random() * 0.44);
  const duration = 420;
  const start = performance.now();

  element.dataset.glitching = "1";
  element.classList.add("is-glitching");
  element.style.minWidth = `${Math.ceil(element.getBoundingClientRect().width)}px`;

  function frame(now: number) {
    const progress = Math.min(1, (now - start) / duration);

    node.data = characters
      .map((character, index) => {
        if (character === " " || !/[a-z0-9]/i.test(character)) {
          return character;
        }

        return progress >= thresholds[index] ? character : randomGlyph(character);
      })
      .join("");

    if (progress < 1) {
      requestAnimationFrame(frame);
      return;
    }

    node.data = original;
    element.style.minWidth = "";
    element.classList.remove("is-glitching");
    delete element.dataset.glitching;
  }

  requestAnimationFrame(frame);
}

/**
 * Pointer/focus event delegation for every `.btn` on the site. The label
 * briefly resolves from random glyphs, the way infisical.com's buttons react
 * on hover, without changing the markup of individual links.
 */
export function GlitchButtons() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const button = target.closest(".btn");

      if (button instanceof HTMLElement) {
        glitch(button);
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;

      if (target instanceof Element) {
        const button = target.closest(".btn");

        if (button instanceof HTMLElement) {
          glitch(button);
        }
      }
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return null;
}
