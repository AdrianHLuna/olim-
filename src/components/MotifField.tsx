import SpiralMotif from "./SpiralMotif";
import RingMotif from "./RingMotif";
import DotsMotif from "./DotsMotif";
import BrushMotif from "./BrushMotif";

interface Fragment {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  width: number;
  height: number;
  opacity: number;
  tone?: "ink" | "primary";
  rotate?: number;
  flip?: boolean;
  /** Recorte, solo aplica a type "spiral". */
  segment?: "full" | "arcos" | "gota";
  /** Cuatro familias de figura visualmente distintas — nunca la misma
   * silueta repetida: "spiral" (remolino real del logo, uso contado por
   * costo de DOM), "ring" (ondas concéntricas), "dots" (constelación) y
   * "brush" (trazo de pincel suelto). */
  type: "spiral" | "ring" | "dots" | "brush";
}

interface MotifFieldProps {
  fragments: Fragment[];
}

/**
 * Varias figuras del lenguaje decorativo de marca dispersas por una
 * sección, cubriendo todo el ancho y alto de la vista — nunca un solo
 * acento en una esquina. El remolino real (SpiralMotif) se reserva para 1
 * momento destacado por composición (referencia barata vía <use>, pero
 * visualmente es "la pieza fuerte"); ring/dots/brush se repiten con
 * libertad para llenar el resto del campo.
 */
export default function MotifField({ fragments }: MotifFieldProps) {
  return (
    <>
      {fragments.map((f, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ top: f.top, bottom: f.bottom, left: f.left, right: f.right, width: f.width, height: f.height, opacity: f.opacity }}
        >
          {f.type === "spiral" && <SpiralMotif className="h-full w-full" segment={f.segment} tone={f.tone} flip={f.flip} rotate={f.rotate} />}
          {f.type === "ring" && <RingMotif className="h-full w-full" tone={f.tone} />}
          {f.type === "dots" && <DotsMotif className="h-full w-full" tone={f.tone} />}
          {f.type === "brush" && <BrushMotif className="h-full w-full" tone={f.tone} flip={f.flip} rotate={f.rotate} />}
        </div>
      ))}
    </>
  );
}
