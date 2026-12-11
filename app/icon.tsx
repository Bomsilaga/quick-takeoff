import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

// Reuse the exact approved artwork and frame only its monogram for the tab icon.
export default async function Icon() {
  const file = await readFile(join(process.cwd(), "public", "quick-takeoff-logo.png"));
  const original = "data:image/png;base64," + file.toString("base64");
  return new ImageResponse(
    <div style={{ display: "flex", position: "relative", width: 48, height: 48, overflow: "hidden", background: "#fff" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={original} width={132} height={132} style={{ position: "absolute", left: -3, top: -44 }} />
    </div>,
    size,
  );
}
