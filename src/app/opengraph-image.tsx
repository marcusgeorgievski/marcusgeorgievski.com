import { ImageResponse } from "next/og";

export const alt = "Marcus Georgievski, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "96px 104px",
          background: "#ffffff",
          color: "#18181b",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -2 }}>
            Marcus Georgievski
          </div>
          <div style={{ fontSize: 36, color: "#71717a" }}>
            Software Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #e4e4e7",
            paddingTop: 32,
            fontSize: 26,
            color: "#71717a",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ color: "#c2380f" }}>Incoming</span>
            <span>Mastercard</span>
          </div>
          <div style={{ display: "flex" }}>marcusgeorgievski.com</div>
        </div>
      </div>
    ),
    size
  );
}
