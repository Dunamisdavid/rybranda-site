export default function ArcMark({
  className = "",
  animate = false,
}: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle
        cx="50" cy="50" r="40"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="9"
        strokeLinecap="butt"
        strokeDasharray="190 760"
        strokeDashoffset={animate ? 760 : 190}
        transform="rotate(35 50 50)"
        className={animate ? "animate-arc" : ""}
      />
    </svg>
  );
}