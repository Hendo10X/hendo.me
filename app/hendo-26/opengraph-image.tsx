import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "hendo ’26";

export default async function Image() {
  const bold = await readFile(join(process.cwd(), "app/og/Geist-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1f4fff",
          color: "#ffffff",
          fontFamily: "Geist",
          fontSize: 208,
          fontWeight: 700,
          letterSpacing: "-0.045em",
        }}>
        hendo ’26
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Geist", data: bold, weight: 700, style: "normal" }],
    }
  );
}
