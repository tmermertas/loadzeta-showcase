import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Load Zeta: know what every load really pays you.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dynamically generated social share image - the headline in the page's own colours, no static asset.
export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#eceef2", color: "#0f172a", padding: "72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
          Load<span style={{ color: "#0369a1", fontWeight: 300, letterSpacing: 4 }}>ZETA</span>
        </div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1, maxWidth: 1000 }}>
          Know what every load really pays you.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: "#4b5768" }}>
          <div style={{ display: "flex", padding: "16px 34px", borderRadius: 999, background: "#0062cc", color: "#fff", fontWeight: 700 }}>30 days free, no card</div>
          <div style={{ display: "flex" }}>loadzeta.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
