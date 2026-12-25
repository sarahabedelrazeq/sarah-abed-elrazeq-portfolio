import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, Software Engineer and Frontend Engineer specialising in React, Next.js and TypeScript`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f5f3ee";
const INK = "#161513";
const MUTED = "#6b675f";
const ACCENT = "#0057ff";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: PAPER,
          color: INK,
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: MUTED,
            fontFamily: "monospace",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: ACCENT }} />
          {profile.roles.join(" · ")}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, lineHeight: 1, letterSpacing: -4 }}>Sarah</div>
          <div style={{ display: "flex", fontSize: 120, lineHeight: 1, letterSpacing: -4, color: MUTED }}>
            Abed Elrazeq<span style={{ color: ACCENT }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${INK}`,
            paddingTop: 24,
            fontSize: 28,
            fontFamily: "sans-serif",
          }}
        >
          <span>React · Next.js · TypeScript</span>
          <span style={{ color: MUTED }}>{profile.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
