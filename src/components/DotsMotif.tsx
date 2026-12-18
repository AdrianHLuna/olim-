interface DotsMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Tercer tipo de figura: constelación de puntos sueltos — brillo/luminosidad
 * de la piel, textura de aparatología (espículas SQT), nunca un trazo que
 * los conecte. Registro granular, distinto de la línea del remolino y del
 * círculo de RingMotif.
 */
export default function DotsMotif({ className = "", tone = "ink" }: DotsMotifProps) {
  const fill = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const dots = [
    { cx: 18, cy: 16, r: 5 },
    { cx: 62, cy: 30, r: 3.5 },
    { cx: 32, cy: 62, r: 4.5 },
    { cx: 88, cy: 80, r: 6 },
    { cx: 105, cy: 35, r: 3.5 },
    { cx: 58, cy: 100, r: 4 },
    { cx: 10, cy: 95, r: 3 },
  ];

  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={fill}
          style={{ animation: `motif-glow ${2.4 + i * 0.3}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}
    </svg>
  );
}
