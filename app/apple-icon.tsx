import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const CELLS: Array<[number, number]> = [
  [1, 0],
  [2, 0],
  [3, 0],
  [0, 1],
  [1, 2],
  [2, 2],
  [3, 2],
  [4, 3],
  [1, 4],
  [2, 4],
  [3, 4],
];

export default async function AppleIcon() {
  const unit = 24;
  const cell = 20;
  const offset = 30;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: "#0c120e",
        }}
      >
        {CELLS.map(([x, y]) => (
          <div
            key={`${x}-${y}`}
            style={{
              position: "absolute",
              left: offset + x * unit,
              top: offset + y * unit,
              width: cell,
              height: cell,
              backgroundColor: x === 3 && y === 4 ? "#b0e483" : "#ffffff",
            }}
          />
        ))}
      </div>
    ),
    size,
  );
}
