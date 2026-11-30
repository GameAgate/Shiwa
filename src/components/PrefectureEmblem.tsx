export function PrefectureEmblem({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sihe-aurora-stroke" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="url(#sihe-aurora-stroke)"
        strokeWidth="1.25"
        strokeOpacity="0.65"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke="#94A3B8"
        strokeWidth="0.75"
        strokeOpacity="0.28"
        strokeDasharray="2 3"
      />
      {/* Architectural arch representing the gate of 斯和府 */}
      <path
        d="M21 43V29C21 22.9249 25.9249 18 32 18C38.0751 18 43 22.9249 43 29V43"
        stroke="url(#sihe-aurora-stroke)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M26 43V30.5C26 27.1863 28.6863 24.5 32 24.5C35.3137 24.5 38 27.1863 38 30.5V43"
        stroke="#E0E7FF"
        strokeWidth="1.1"
        strokeOpacity="0.75"
      />
      <line x1="17" y1="43" x2="47" y2="43" stroke="url(#sihe-aurora-stroke)" strokeWidth="1.25" strokeLinecap="round" />
      {/* Aurora zenith star */}
      <path
        d="M32 10L33.4 13.6L37 15L33.4 16.4L32 20L30.6 16.4L27 15L30.6 13.6L32 10Z"
        fill="url(#sihe-aurora-stroke)"
      />
    </svg>
  );
}
