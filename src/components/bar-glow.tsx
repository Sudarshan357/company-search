"use client";

import { useEffect, useState } from "react";

/** Outside the component, so moving between pages doesn't run the light again. */
let lightWasShown = false;

/**
 * What a selected search bar looks like: a border and a stronger glow, laid over the bar so its size
 * never changes. The first time, a light runs once around the border. All the looks are in hero.css.
 */
export function BarGlow() {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const box = document.getElementById("q");
    if (!box) return;
    const start = () => {
      if (lightWasShown || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      lightWasShown = true;
      setIsRunning(true);
    };
    const stop = () => {
      lightWasShown = true;
      setIsRunning(false);
    };
    box.addEventListener("focus", start);
    box.addEventListener("input", stop);
    box.addEventListener("blur", stop);
    if (document.activeElement === box) start();
    return () => {
      box.removeEventListener("focus", start);
      box.removeEventListener("input", stop);
      box.removeEventListener("blur", stop);
    };
  }, []);

  return (
    <span aria-hidden data-bar-glow className="bar-glow">
      {isRunning && (
        <svg data-light className="bar-light" onAnimationEnd={() => setIsRunning(false)}>
          {/* A long faint line with a short bright one at its front. */}
          <rect pathLength="100" strokeDasharray="20 80" opacity="0.45" />
          <rect pathLength="100" strokeDasharray="0 12 8 80" />
        </svg>
      )}
    </span>
  );
}
