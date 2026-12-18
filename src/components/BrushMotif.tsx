interface BrushMotifProps {
  className?: string;
  tone?: "ink" | "primary";
  flip?: boolean;
  rotate?: number;
}

/**
 * Cuarto tipo de figura: un único trazo de pincel suelto, horizontal —
 * un barrido de sérum/crema, un solo gesto manuscrito — registro ligero y
 * lineal, distinto de la densidad del remolino real (SpiralMotif) y de las
 * figuras cerradas (RingMotif/DotsMotif).
 */
export default function BrushMotif({ className = "", tone = "ink", flip = false, rotate = 0 }: BrushMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const transforms = [flip ? "scaleX(-1)" : "", rotate ? `rotate(${rotate}deg)` : ""].filter(Boolean).join(" ");

  return (
    <svg
      viewBox="0 0 220 50"
      fill="none"
      className={className}
      style={{ ["--motif-length" as string]: 340, transform: transforms || undefined }}
      aria-hidden="true"
    >
      <path
        d="M6 38 C 50 8, 90 48, 130 20 C 160 0, 190 14, 214 6"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="340"
        style={{ animation: "motif-draw 2.2s ease-out forwards" }}
      />
    </svg>
  );
}
