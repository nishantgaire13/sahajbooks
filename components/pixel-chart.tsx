export function PixelChart({
  values,
  highlight = -1,
  className = "",
  tone = "text-line-2",
  highlightTone = "text-brand",
}: {
  values: readonly number[];
  highlight?: number;
  className?: string;
  tone?: string;
  highlightTone?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-full items-end gap-[3px] ${className}`}
    >
      {values.map((value, index) => (
        <div
          key={index}
          className="relative min-w-0 flex-1"
          style={{ height: `${Math.max(6, Math.min(100, value))}%` }}
        >
          <span
            className={`pixelfill absolute inset-0 ${
              index === highlight ? highlightTone : tone
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export function PixelLegend({
  items,
}: {
  items: readonly { label: string; tone: string }[];
}) {
  return (
    <ul className="flex flex-wrap items-center gap-4">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span className={`inline-block h-2 w-2 ${item.tone}`} aria-hidden="true" />
          <span className="mono text-[10px] uppercase tracking-[0.08em] text-faint">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
