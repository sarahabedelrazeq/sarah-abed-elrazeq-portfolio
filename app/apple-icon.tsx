import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161513",
          color: "#f5f3ee",
          fontSize: 120,
          fontStyle: "italic",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        S
        <div
          style={{
            position: "absolute",
            right: 38,
            bottom: 42,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: "#3d8bff",
          }}
        />
      </div>
    ),
    size,
  );
}
