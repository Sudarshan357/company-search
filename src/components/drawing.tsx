const BLUE = "#8fb0da";
const DARK_BLUE = "#6f97ca";

/** A drawer of company records with one picked out. Only decoration, so it is never read out. */
export function Drawing({ className }: { className: string }) {
  return (
    <svg
      data-drawing
      aria-hidden
      viewBox="0 0 430 236"
      className={`fill-none stroke-2 dark:opacity-88 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M70 78v-10a6 6 0 0 1 6-6h70a6 6 0 0 1 5 3l6 9h177a6 6 0 0 1 6 6v150h-270z"
        fill="#d5e4f7"
        stroke={BLUE}
      />
      <path
        d="M82 100v-10a6 6 0 0 1 6-6h70a6 6 0 0 1 5 3l6 9h177a6 6 0 0 1 6 6v150h-270z"
        fill="#e0ebf9"
        stroke={BLUE}
      />
      <path
        d="M176 30v-10a6 6 0 0 1 6-6h64a6 6 0 0 1 5 3l6 9h103a6 6 0 0 1 6 6v170h-190z"
        fill="#f4b942"
        stroke="#b98214"
      />
      <path d="M196 54h96M196 70h132M196 86h70" stroke="#7a5200" />
      <path
        d="M94 128v-10a6 6 0 0 1 6-6h70a6 6 0 0 1 5 3l6 9h177a6 6 0 0 1 6 6v150h-270z"
        fill="#d5e4f7"
        stroke={BLUE}
      />
      <path
        d="M106 150v-10a6 6 0 0 1 6-6h70a6 6 0 0 1 5 3l6 9h177a6 6 0 0 1 6 6v150h-270z"
        fill="#eaf2fc"
        stroke={BLUE}
      />
      <path d="M44 172h372l-10 70H54z" fill="#fff" stroke={DARK_BLUE} />
      <rect x="190" y="190" width="80" height="26" rx="5" fill="#e6effa" stroke={DARK_BLUE} />
      <path d="M203 203h54" stroke={DARK_BLUE} />
      <circle
        cx="346"
        cy="78"
        r="33"
        fill="#fff"
        fillOpacity=".72"
        stroke="#1b4b8f"
        style={{ strokeWidth: 6 }}
      />
      <path d="m370 102 26 27" stroke="#1b4b8f" style={{ strokeWidth: 9 }} />
      <path d="m332 78 10 10 18-20" stroke="#1c6b3f" style={{ strokeWidth: 5 }} />
    </svg>
  );
}
