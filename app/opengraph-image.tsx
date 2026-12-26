import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, Software Engineer specialising in React, Next.js and TypeScript`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BLUE = "#0073ff";
const LIGHT = "#f1f1f1";
const INK = "#0a0a0a";

// Read once at module level so the image is generated at build time.
const [regular, bold, icon] = await Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Oswald-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Oswald-Bold.ttf")),
  readFile(join(process.cwd(), "app/icon.svg"), "base64"),
]);

export default function OpenGraphImage() {
  const [firstName, ...lastNames] = profile.name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: BLUE,
          color: LIGHT,
          fontFamily: "Oswald",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, color: INK }}>{profile.roles.join(" · ")}</div>
          <img src={`data:image/svg+xml;base64,${icon}`} width={120} height={120} alt="" />
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 116, lineHeight: 1.15, paddingBottom: 20 }}>
          <div style={{ fontWeight: 700 }}>{firstName}</div>
          <div>{lastNames.join(" ")}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${INK}`,
            paddingTop: 22,
            fontSize: 30,
            color: INK,
          }}
        >
          <span>React · Next.js · TypeScript</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Oswald", data: regular, weight: 400, style: "normal" },
        { name: "Oswald", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
