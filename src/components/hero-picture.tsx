"use client";

import type { PointerEvent } from "react";

const MAX_TILT = { x: 5, y: 7 };
const GROWN = "1.03";

/** Leans towards the mouse. Touch screens and people who asked for less motion get a still picture. */
function tilt({ currentTarget: frame, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  const canTilt = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
  if (pointerType !== "mouse" || !canTilt) return;
  const { left, top, width, height } = frame.getBoundingClientRect();
  // From -1 on one side to 1 on the other.
  const across = ((clientX - left) / width) * 2 - 1;
  const down = ((clientY - top) / height) * 2 - 1;
  frame.style.setProperty("--tilt-y", `${across * MAX_TILT.y}deg`);
  frame.style.setProperty("--tilt-x", `${-down * MAX_TILT.x}deg`);
  frame.style.setProperty("--grow", GROWN);
}

function settle({ currentTarget: frame }: PointerEvent<HTMLElement>) {
  for (const name of ["--tilt-x", "--tilt-y", "--grow"]) frame.style.removeProperty(name);
}

/**
 * One theme's picture. The other theme's one is hidden, and browsers don't download a hidden picture
 * that is lazy.
 */
function ThemePicture({ file, className }: { file: string; className: string }) {
  return (
    <picture className={`hero-picture size-full ${className}`}>
      <source media="(max-width: 767px)" srcSet={`/${file}-small.webp`} />
      <img
        loading="lazy"
        src={`/${file}.webp`}
        srcSet={`/${file}-small.webp 640w, /${file}.webp 1040w`}
        sizes="472px"
        width={1040}
        height={705}
        alt=""
        // The search box should be ready before the picture. Its space is already kept.
        fetchPriority="low"
        className="size-full object-contain"
      />
    </picture>
  );
}

/** Decoration only, so it has no words. `className` gives it a fixed size, so nothing jumps when it loads. */
export function HeroPicture({ className }: { className: string }) {
  return (
    <div data-picture onPointerMove={tilt} onPointerLeave={settle} className={className}>
      <ThemePicture file="hero-companies" className="block dark:hidden" />
      <ThemePicture file="hero-companies-dark" className="hidden dark:block" />
    </div>
  );
}
