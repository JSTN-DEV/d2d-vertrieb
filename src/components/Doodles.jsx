/* Subtle abstract blue decorative accents used near hero visuals & sections. */

export function Squiggle({ className = "" }) {
  return (
    <svg
      className={className}
      width="120"
      height="34"
      viewBox="0 0 120 34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 24C12 6 22 6 32 24S52 42 62 24 82 6 92 24s20 18 26 6"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "" }) {
  return (
    <svg
      className={className}
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 2c1.6 9.8 8.2 16.4 18 18-9.8 1.6-16.4 8.2-18 18-1.6-9.8-8.2-16.4-18-18C13.8 18.4 20.4 11.8 22 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Dots({ className = "" }) {
  return (
    <svg
      className={className}
      width="92"
      height="92"
      viewBox="0 0 92 92"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 5 }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={6 + c * 20}
            cy={6 + r * 20}
            r="3"
            fill="currentColor"
          />
        ))
      )}
    </svg>
  );
}

export function Ring({ className = "" }) {
  return (
    <svg
      className={className}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="3" strokeDasharray="6 12" />
    </svg>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg
      className={className}
      width="70"
      height="58"
      viewBox="0 0 70 58"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8c20 30 38 38 60 36M63 44l1-15M64 44l-16 2"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BlobBackdrop({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M300 60c70 0 140 25 180 80s50 130 30 195-80 120-150 140-150 10-205-35-95-120-85-190 55-135 115-170 60-20 115-20Z"
      />
    </svg>
  );
}

export function ZigZag({ className = "" }) {
  return (
    <svg className={className} width="80" height="48" viewBox="0 0 80 48" fill="none" aria-hidden="true">
      <path
        d="M4 36L20 12L36 28L52 8L68 24L76 16"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="120"
        style={{ strokeDashoffset: 120 }}
        className="[animation:draw-line_3s_ease-in-out_infinite_alternate]"
      />
    </svg>
  );
}

export function PlusGrid({ className = "" }) {
  return (
    <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {[16, 32, 48].map((x) =>
        [16, 32, 48].map((y) => (
          <path key={`${x}-${y}`} d={`M${x - 4} ${y}h8M${x} ${y - 4}v8`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        ))
      )}
    </svg>
  );
}

export function CircleBurst({ className = "" }) {
  return (
    <svg className={`animate-wiggle ${className}`} width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="8" fill="currentColor" opacity="0.35" />
      <circle cx="28" cy="28" r="16" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.35" />
    </svg>
  );
}
