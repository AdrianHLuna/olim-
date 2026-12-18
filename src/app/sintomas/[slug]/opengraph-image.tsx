import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { symptoms, doctor } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Información de medicina estética del sitio oficial";

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export default async function OpengraphImage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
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
          justifyContent: "space-between",
          padding: "80px",
          background: "#faf4f0",
          borderTop: "16px solid #a8823d",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 600, lineHeight: 1.1, color: "#1f3b32" }}>{symptom?.name}</div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 24, color: "#7a6f68" }}>{`${doctor.name} · ${doctor.specialistTitle}`}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={110} height={110} alt="" />
      </div>
    ),
    size
  );
}
