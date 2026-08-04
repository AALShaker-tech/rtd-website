import { ImageResponse } from "next/og";

/**
 * Social-share (Open Graph / Twitter) card, generated at build time in brand
 * colors. Latin text only: the font bundled with next/og cannot shape Arabic
 * glyphs (build fails), so the Arabic tagline lives in `alt` until this is
 * replaced by a static branded public/og.jpg with the real logo.
 */

export const alt = "RTD Premium Ride — رحلات فاخرة";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #1c1c1f 0%, #101012 60%, #0b0b0d 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
          <div style={{ fontSize: 148, fontWeight: 700, color: "#2ec4b6", letterSpacing: 6 }}>RTD</div>
          <div style={{ fontSize: 44, color: "#7fded4", letterSpacing: 10 }}>PREMIUM RIDE</div>
        </div>
        <div style={{ fontSize: 30, color: "rgba(255,255,255,0.65)", marginTop: 36 }}>
          Luxury chauffeured transportation · Saudi Arabia · rtd.sa
        </div>
        <div
          style={{
            marginTop: 44,
            width: 140,
            height: 6,
            borderRadius: 3,
            background: "linear-gradient(135deg, #7fded4 0%, #2ec4b6 45%, #1e9c8f 100%)",
          }}
        />
      </div>
    ),
    size,
  );
}
