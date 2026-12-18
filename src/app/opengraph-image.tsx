import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { doctor } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Olimé Advanced Beauty Lab";

export default async function OpengraphImage() {
  const logoData = readFileSync(join(process.cwd(), "public/brand/logo-icon.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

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
          gap: 24,
          background: "#faf4f0",
          borderTop: "16px solid #a8823d",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={220} height={220} alt="" />
        <div style={{ display: "flex", fontSize: 56, fontWeight: 600, fontStyle: "italic", color: "#1f3b32" }}>Olimé</div>
        <div style={{ display: "flex", fontSize: 26, color: "#7a6f68" }}>{doctor.specialistTitle}</div>
      </div>
    ),
    size
  );
}
