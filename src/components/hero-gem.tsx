/** Decorative brilliant-cut gem used as a brand mark on inner pages. */
export function HeroGem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="gem-stroke" x1="40" y1="40" x2="440" y2="440">
          <stop stopColor="var(--gold)" />
          <stop offset="0.55" stopColor="var(--action)" />
          <stop offset="1" stopColor="var(--trust-deep)" />
        </linearGradient>
        <radialGradient id="gem-core" cx="50%" cy="50%" r="50%">
          <stop stopColor="var(--gold)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--action)" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <g className="gem-turn">
        <path
          d="M240 8 472 240 240 472 8 240Z"
          stroke="var(--paper)"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeDasharray="3 12"
        />
      </g>
      <path d="M240 18 462 240 240 462 18 240Z" stroke="var(--paper)" strokeOpacity="0.1" />
      <path d="M240 32 448 240 240 448 32 240Z" stroke="url(#gem-stroke)" strokeWidth="10" />
      <path
        d="M240 112 368 240 240 368 112 240Z"
        stroke="var(--paper)"
        strokeOpacity="0.5"
        strokeWidth="2.5"
      />
      <path
        d="M240 150 330 240 240 330 150 240Z"
        stroke="var(--window)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path d="M240 206 274 240 240 274 206 240Z" fill="url(#gem-core)" />
      <path
        d="M240 32V112M240 368V448M32 240H112M368 240H448"
        stroke="var(--paper)"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <circle cx="240" cy="240" r="180" stroke="var(--action)" strokeOpacity="0.14" />
    </svg>
  );
}
