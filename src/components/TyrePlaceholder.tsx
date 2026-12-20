/**
 * Neutral stand-in shown wherever a BANFF product photo has not been supplied.
 * It is deliberately abstract so it is never mistaken for a real product image.
 */
export default function TyrePlaceholder({
  label = "Photo coming soon",
  surface = "light",
  className = "",
}: {
  label?: string;
  surface?: "light" | "dark";
  className?: string;
}) {
  const dark = surface === "dark";
  const stroke = dark ? "rgba(255,255,255,0.18)" : "rgba(14,34,56,0.14)";
  const treads = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-4 ${
        dark ? "bg-charcoal-800" : "bg-gradient-to-br from-grey-100 to-grey-200/70"
      } ${className}`}
    >
      <svg viewBox="0 0 200 200" aria-hidden className="w-2/5 max-w-[180px]">
        <circle cx="100" cy="100" r="92" fill="none" stroke={stroke} strokeWidth="14" />
        <circle cx="100" cy="100" r="62" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="100" cy="100" r="40" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="100" cy="100" r="10" fill={stroke} />
        {treads.map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="4"
            x2="100"
            y2="20"
            stroke={dark ? "#16191e" : "#eef1f4"}
            strokeWidth="3"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
        {[0, 72, 144, 216, 288].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="48"
            x2="100"
            y2="88"
            stroke={stroke}
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </svg>
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-white/45" : "text-grey-400"}`}
      >
        {label}
      </span>
    </div>
  );
}
