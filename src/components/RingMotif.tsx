interface RingMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Segundo tipo de figura de marca: ondas concéntricas (una gota de sérum /
 * un espejo de agua), eco del círculo del propio isotipo "Olimé" — silueta
 * compacta y circular, deliberadamente distinta del remolino denso de
 * SpiralMotif y de la dispersión granular de DotsMotif.
 */
export default function RingMotif({ className = "", tone = "ink" }: RingMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const rings = [14, 27, 40];

  return (
    <svg viewBox="0 0 90 90" fill="none" className={className} aria-hidden="true">
      {rings.map((r, i) => (
        <circle
          key={r}
          cx="45"
          cy="45"
          r={r}
          stroke={stroke}
          strokeWidth="1.6"
          style={{ animation: `motif-glow ${3 + i * 0.5}s ease-in-out ${i * 0.5}s infinite` }}
        />
      ))}
    </svg>
  );
}
