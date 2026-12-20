// Hand-drawn underline. It draws itself as it scrolls into view where the browser supports it (see globals.css).
export default function Squiggle({ color = "#fbb800", className = "" }) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" className={`pointer-events-none block h-[.28em] ${className}`} aria-hidden="true">
      <path className="squiggle" pathLength="1" d="M3 10C30 3 52 3 78 7s48 6 72 1 32-5 47-3" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
