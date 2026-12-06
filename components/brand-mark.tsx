export function BrandMark({ gradient = false }: { gradient?: boolean }) {
  return (
    <svg viewBox="35 70 430 355" fill="none" aria-hidden="true" className="brand-mark">
      {gradient && (
        <defs>
          <linearGradient id="hero-brand-gradient" x1="370" y1="80" x2="130" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--brand-highlight)" />
            <stop offset=".5" stopColor="var(--brand-mid)" />
            <stop offset="1" stopColor="var(--brand-shadow)" />
          </linearGradient>
        </defs>
      )}
      <g transform="translate(0 -62.5) scale(1 1.25)" stroke={gradient ? "url(#hero-brand-gradient)" : "currentColor"} strokeWidth={gradient ? 9 : 7} strokeLinejoin="miter">
        <path d="M65 110H180L320 250L180 390H65V110Z" />
        <path d="M102 148H164L266 250L164 352H102V148Z" />
        <path d="M245 390V110L435 390V110" />
        <path d="M282 390V230L398 390M282 110L398 270V110" />
      </g>
    </svg>
  )
}
