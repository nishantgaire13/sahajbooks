type PixelBandProps = {
  cols?: number;
  rows?: number;
  tone?: string;
  flip?: boolean;
  className?: string;
};

/**
 * Deterministic pixel-dissolve band. Squares get denser as they approach the
 * adjacent section, which is how the transition reads as a dissolve rather
 * than a hard rule. Purely presentational.
 */
export function PixelBand({
  cols = 72,
  rows = 2,
  tone = "currentColor",
  flip = false,
  className = "",
}: PixelBandProps) {
  const cells: Array<{ key: string; on: boolean }> = [];

  for (let row = 0; row < rows; row += 1) {
    const step = flip ? rows - 1 - row : row;
    for (let col = 0; col < cols; col += 1) {
      const noise = ((col * 37 + step * 91 + ((col * col) % 19) + 7) % 100) / 100;
      const density = 0.2 + 0.78 * ((step + 1) / rows);
      cells.push({ key: `${row}-${col}`, on: noise < density });
    }
  }

  return (
    <div
      aria-hidden="true"
      className={`pixel-band ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {cells.map((cell) => (
        <span key={cell.key} className={cell.on ? "pixel-band__on" : undefined} />
      ))}
    </div>
  );
}
