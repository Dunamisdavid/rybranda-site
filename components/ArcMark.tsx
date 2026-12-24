export default function ArcMark({
  className = "",
  rotate = 35,
  stroke = "#FFBC00",
  width = 9,
}: { className?: string; rotate?: number; stroke?: string; width?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <circle cx="50" cy="50" r="40" fill="none" stroke={stroke} strokeWidth={width}
              strokeDasharray="190 760" strokeDashoffset={190}
              transform={`rotate(${rotate} 50 50)`} />
    </svg>
  );
}