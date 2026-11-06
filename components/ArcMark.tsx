export default function ArcMark({
  className = "",
  rotate = 35,
  stroke = "#FFBC00",
  width = 9,
  animate = false,
}: {
  className?: string;
  rotate?: number;
  stroke?: string;
  width?: number;
  animate?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeDasharray="190 760"
        strokeDashoffset={animate ? 760 : 190}
        transform={`rotate(${rotate} 50 50)`}
        className={animate ? "animate-arc" : ""}
      />
    </svg>
  );
}