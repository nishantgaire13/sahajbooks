import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const INK = "#0a0f0b";
const MUTED = "#5c665e";
const FAINT = "#6a746c";
const LINE = "#e3e7de";
const LINE_2 = "#ccd3c5";
const PAPER_2 = "#f6f8f1";
const MARK = "#c9f0a4";
const DARK = "#0c120e";

async function loadFont(file: string) {
  return readFile(
    join(process.cwd(), "node_modules/geist/dist/fonts", file),
  );
}

const MONOGRAM: Array<[number, number]> = [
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

function Monogram({ size = 26 }: { size?: number }) {
  const unit = size / 5;
  const cell = unit * 0.82;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: size,
        height: size,
      }}
    >
      {MONOGRAM.map(([x, y]) => (
        <div
          key={`${x}-${y}`}
          style={{
            position: "absolute",
            left: x * unit,
            top: y * unit,
            width: cell,
            height: cell,
            backgroundColor: x === 3 && y === 4 ? "#7fce52" : INK,
          }}
        />
      ))}
    </div>
  );
}

const rows = [
  { label: "VAT Q4 2024", value: "£8,660", status: "Filed" },
  { label: "Payroll Nov", value: "£13,479", status: "RTI sent" },
  { label: "CT600 2023/24", value: "£12,400", status: "Filed" },
];

export async function renderOgImage() {
  const [regular, medium, mono] = await Promise.all([
    loadFont("geist-sans/Geist-Regular.ttf"),
    loadFont("geist-sans/Geist-Medium.ttf"),
    loadFont("geist-mono/GeistMono-Medium.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          fontFamily: "Geist",
          color: INK,
        }}
      >
        {/* left column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 720,
            height: "100%",
            padding: "64px 0 56px 72px",
            borderRight: `1px solid ${LINE}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Monogram size={30} />
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 500,
                letterSpacing: -0.9,
              }}
            >
              SahajBooks
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: `1px solid ${LINE_2}`,
                padding: "7px 12px",
                alignSelf: "flex-start",
                fontSize: 15,
                letterSpacing: 0.6,
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 12,
                  height: 12,
                  backgroundColor: MARK,
                }}
              />
              ACCA qualified · UK compliance
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 30,
                fontSize: 74,
                fontWeight: 500,
                lineHeight: 1.02,
                letterSpacing: -3.4,
              }}
            >
              <div style={{ display: "flex" }}>Clean books.</div>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ display: "flex" }}>Zero stress.</div>
                <div
                  style={{
                    display: "flex",
                    width: 74,
                    height: 16,
                    marginTop: 26,
                    backgroundColor: MARK,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 26,
                maxWidth: 560,
                fontSize: 21,
                lineHeight: 1.45,
                color: MUTED,
                letterSpacing: -0.3,
              }}
            >
              Payroll, bookkeeping, VAT, corporation tax and year-end accounts
              handled remotely by one ACCA qualified team.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              borderTop: `1px solid ${LINE}`,
              paddingTop: 22,
              fontFamily: "GeistMono",
              fontSize: 15,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              color: FAINT,
            }}
          >
            <div style={{ display: "flex" }}>50+ UK clients</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>99% on-time filing</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>40–60% below UK rates</div>
          </div>
        </div>

        {/* right column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 480,
            height: "100%",
            backgroundColor: PAPER_2,
            padding: "0 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: `1px solid ${LINE_2}`,
              backgroundColor: "#ffffff",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderBottom: `1px solid ${LINE}`,
                backgroundColor: "#ffffff",
                fontFamily: "GeistMono",
                fontSize: 13,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: FAINT,
              }}
            >
              <div style={{ display: "flex" }}>Compliance 2025–26</div>
              <div style={{ display: "flex", color: "#1b6c3c" }}>On track</div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "18px 16px",
                borderBottom: `1px solid ${LINE}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontFamily: "GeistMono",
                  fontSize: 12,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                  color: FAINT,
                }}
              >
                Filed this quarter
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 12,
                  marginTop: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    fontFamily: "GeistMono",
                    fontSize: 46,
                    letterSpacing: -2,
                  }}
                >
                  21
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: 15,
                    color: MUTED,
                    paddingBottom: 8,
                  }}
                >
                  returns, zero late
                </div>
              </div>
            </div>

            {rows.map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "13px 16px",
                  borderBottom: `1px solid ${LINE}`,
                  fontSize: 15,
                }}
              >
                <div style={{ display: "flex", color: MUTED }}>{row.label}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      display: "flex",
                      fontFamily: "GeistMono",
                      fontSize: 14,
                    }}
                  >
                    {row.value}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      padding: "3px 7px",
                      backgroundColor: "#e6f5df",
                      color: "#1b6c3c",
                      fontSize: 11,
                      letterSpacing: 0.4,
                      textTransform: "uppercase",
                    }}
                  >
                    {row.status}
                  </div>
                </div>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 16px",
                fontSize: 12,
                color: FAINT,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 12,
                  height: 12,
                  backgroundColor: "#2f7d4f",
                }}
              />
              HMRC · Companies House · MTD compatible
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 22,
              padding: "12px 14px",
              backgroundColor: DARK,
              color: "#ffffff",
              fontFamily: "GeistMono",
              fontSize: 13,
              letterSpacing: 0.6,
              textTransform: "uppercase",
            }}
          >
            sahajbooks.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "GeistMono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
