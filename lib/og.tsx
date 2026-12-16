import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }

export async function ogCard({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string
  title: string
  detail?: string
}) {
  const [font, logo] = await Promise.all([
    readFile(
      join(process.cwd(), "node_modules/@fontsource/fraunces/files/fraunces-latin-500-normal.woff"),
    ),
    readFile(join(process.cwd(), "public/brand/logo.png")),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#233C2D",
          color: "#F3EFE5",
        }}
      >
        <div style={{ width: 18, height: "100%", background: "#F5A9C8" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            {/* Satori renders <img>, not next/image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`data:image/png;base64,${logo.toString("base64")}`}
              width={320}
              height={119}
              alt=""
            />
            <div
              style={{
                fontSize: 22,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#ABB69A",
                fontFamily: "Fraunces",
              }}
            >
              {eyebrow}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces" }}>
            <div
              style={{
                fontSize: title.length > 32 ? 68 : 86,
                lineHeight: 0.95,
                letterSpacing: -2,
                maxWidth: 920,
              }}
            >
              {title}
            </div>
            {detail ? (
              <div style={{ display: "flex", alignItems: "center", marginTop: 28 }}>
                <div style={{ width: 72, height: 4, background: "#F5A9C8", marginRight: 18 }} />
                <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>{detail}</div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [{ name: "Fraunces", data: font, weight: 500, style: "normal" }],
    },
  )
}
