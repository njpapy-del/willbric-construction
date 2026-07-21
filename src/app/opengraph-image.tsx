import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Willbric Construction — Construire l'excellence, bâtir l'avenir";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0d1b2a 0%, #142a40 55%, #060d15 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #d4af37",
              color: "#d4af37",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            W
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
            <span>WILLBRIC</span>
            <span style={{ fontSize: 14, color: "#d4af37", letterSpacing: 6 }}>CONSTRUCTION</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: 900,
            background: "linear-gradient(120deg, #ead9a0, #d4af37 45%, #8f7423)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Construire l&apos;excellence, bâtir l&apos;avenir.
        </div>

        <div style={{ display: "flex", marginTop: 32, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>
          Cameroun · Tunisie · Allemagne
        </div>
      </div>
    ),
    size
  );
}
