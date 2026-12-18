interface SpiralMotifProps {
  className?: string;
  tone?: "ink" | "primary";
  /** Qué tramo del remolino se recorta como viewBox — nunca la silueta
   * completa repetida: "arcos" muestra solo las espirales superiores,
   * "gota" solo el gancho/coma inferior. */
  segment?: "full" | "arcos" | "gota";
  flip?: boolean;
  rotate?: number;
}

// Bounding box real del path (en unidades del SVG original, mm) — medido por
// escaneo de canal alfa sobre el render rasterizado del logo fuente.
const BBOX = { x: 53.91, y: 30.45, w: 108.53, h: 115.7 };
const VIEWBOX: Record<NonNullable<SpiralMotifProps["segment"]>, string> = {
  full: `${BBOX.x} ${BBOX.y} ${BBOX.w} ${BBOX.h}`,
  arcos: `${BBOX.x} ${BBOX.y} ${BBOX.w} ${BBOX.h * 0.58}`,
  gota: `${BBOX.x} ${BBOX.y + BBOX.h * 0.42} ${BBOX.w} ${BBOX.h * 0.58}`,
};

/**
 * Motivo de marca real: el remolino dibujado a mano del isotipo de Olimé,
 * referenciado vía <use> hacia el <path id="olime-spiral"> definido una
 * sola vez en BrandMotifDefs (montado en el layout raíz) — nunca se
 * duplica el path de 34k caracteres en el DOM. `segment`/`flip`/`rotate`
 * permiten que cada aparición muestre un fragmento y orientación distintos.
 */
export default function SpiralMotif({ className = "", tone = "ink", segment = "full", flip = false, rotate = 0 }: SpiralMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const transforms = [flip ? "scaleX(-1)" : "", rotate ? `rotate(${rotate}deg)` : ""].filter(Boolean).join(" ");

  return (
    <svg
      viewBox={VIEWBOX[segment]}
      className={className}
      style={{ ["--motif-length" as string]: 4000, transform: transforms || undefined }}
      aria-hidden="true"
    >
      <use href="#olime-spiral" stroke={stroke} strokeDasharray={4000} style={{ animation: "motif-draw 3.4s ease-out forwards" }} />
    </svg>
  );
}
