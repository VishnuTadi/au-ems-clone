// Generic placeholder university crest (not a real institution's logo).
export default function Crest({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="University crest"
      role="img"
    >
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="#8a1f1f" strokeWidth="3" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#8a1f1f" strokeWidth="1.5" />
      <g fill="#8a1f1f">
        <path d="M50 20 L54 34 L68 34 L57 43 L61 57 L50 48 L39 57 L43 43 L32 34 L46 34 Z" />
        <rect x="30" y="64" width="40" height="4" rx="1" />
        <text x="50" y="80" textAnchor="middle" fontSize="7" fontWeight="bold">
          EST. 1926
        </text>
      </g>
    </svg>
  );
}
