import Link from "next/link";
import type { Metadata } from "next";
import { symptoms } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MotifField from "@/components/MotifField";

export const metadata: Metadata = {
  title: "Síntomas y Preocupaciones Estéticas",
  description: "Guía de síntomas y preocupaciones estéticas frecuentes y cuándo buscar valoración médica en Olimé Advanced Beauty Lab.",
  alternates: { canonical: "/sintomas" },
};

/** Lista tipográfica alfabética de 2 columnas, sin miniatura circular de
 * imagen — distinta de la lista de una sola columna con círculos de otras
 * páginas del proyecto. */
export default function SintomasPage() {
  const sorted = [...symptoms].sort((a, b) => a.name.localeCompare(b.name, "es"));

  return (
    <main className="relative mx-auto max-w-4xl px-4 pb-20">
      <div className="relative min-h-[170px] overflow-hidden">
        <MotifField
          fragments={[
            { type: "spiral", segment: "gota", top: "-6%", right: "-6%", width: 110, height: 86, opacity: 0.15, tone: "primary" },
            { type: "ring", top: "-10%", left: "-2%", width: 85, height: 85, opacity: 0.13 },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas" }]} />
        <header className="relative mb-10">
          <h1 className="font-heading text-3xl font-semibold text-ink">Lo que sientes o notas</h1>
        </header>
      </div>

      <ul className="grid gap-x-10 gap-y-1 pb-16 sm:grid-cols-2">
        {sorted.map((symptom) => (
          <li key={symptom.id} className="border-b border-border">
            <Link href={`/sintomas/${symptom.slug}`} className="flex items-baseline justify-between gap-3 py-4 text-ink transition-colors hover:text-primary">
              <span className="font-heading font-medium">{symptom.name}</span>
              <span aria-hidden="true" className="shrink-0 text-primary">+</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
