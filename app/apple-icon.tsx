import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Read once at module level so the image is generated at build time.
const icon = await readFile(join(process.cwd(), "app/icon.svg"), "base64");

export default function AppleIcon() {
  return new ImageResponse(
    (
      // iOS rounds the corners itself, so the tile fills the whole square.
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0073ff" }}>
        <img src={`data:image/svg+xml;base64,${icon}`} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
