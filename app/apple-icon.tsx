import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#233C2D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <div
            style={{
              width: 28,
              height: 52,
              background: "#F5A9C8",
              borderRadius: 28,
              transform: "rotate(-28deg)",
              marginRight: -6,
            }}
          />
          <div
            style={{
              width: 28,
              height: 52,
              background: "#F5A9C8",
              borderRadius: 28,
              transform: "rotate(28deg)",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  )
}
