// Brutalist bell — sharp caps, miter joins. No dependency.

export function Bell({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {/* dome */}
      <path d="M6 16 V11 A6 6 0 0 1 18 11 V16" />
      {/* lip */}
      <line x1="4" y1="16" x2="20" y2="16" />
      {/* clapper */}
      <path d="M10 19 A2 2 0 0 0 14 19" />
      {/* top stem */}
      <line x1="12" y1="6" x2="12" y2="4" />
    </svg>
  );
}
