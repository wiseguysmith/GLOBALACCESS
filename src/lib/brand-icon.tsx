import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Render the original lockup intact on a square canvas for device icons. */
export async function brandIcon(size: number) {
  const image = await readFile(join(process.cwd(), "public/images/global-access-lockup.png"));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#030b18" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="GLOBAL Access" src={`data:image/png;base64,${image.toString("base64")}`} width={size} height={Math.round(size * 533 / 1600)} />
    </div>,
    { width: size, height: size },
  );
}
