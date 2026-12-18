import { ShieldAlert } from "lucide-react";

interface AlarmSignsSectionProps {
  signs: string[];
}

/**
 * Señales que ameritan una valoración médica general antes que un
 * tratamiento estético — nunca "acude a urgencias" (no aplica a medicina
 * estética electiva), usa `--accent` (arcilla-rosada) como único campo de
 * color reservado del sitio, nunca la paleta roja genérica.
 */
export default function AlarmSignsSection({ signs }: AlarmSignsSectionProps) {
  return (
    <section className="card-halo my-8 border-2 border-accent bg-accent/5 p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-accent">
        <ShieldAlert className="shrink-0" aria-hidden="true" />
        Cuándo buscar valoración médica antes de un tratamiento estético
      </h2>
      <p className="mt-2 text-sm text-ink/80">
        Si presentas cualquiera de lo siguiente, busca primero una valoración médica general: estos signos pueden
        tener una causa distinta a la estética y conviene descartarla antes de iniciar cualquier procedimiento.
      </p>
      <ul className="mt-4 space-y-2 text-sm text-ink">
        {signs.map((sign, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden="true" className="text-accent">•</span>
            <span>{sign}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
