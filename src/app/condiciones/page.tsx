import Link from "next/link";
import type { Metadata } from "next";
import { diseases } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import MotifField from "@/components/MotifField";

export const metadata: Metadata = {
  title: "Condiciones que Tratamos",
  description: "Catálogo de condiciones estéticas faciales y corporales tratadas en Olimé Advanced Beauty Lab, Ciudad de México.",
  alternates: { canonical: "/condiciones" },
};

/** Índice tipo "portada editorial": las 2 primeras condiciones destacadas
 * en tarjetas grandes de 2 columnas, el resto en una grilla más densa de
 * 3 — nunca la grilla uniforme de tarjetas idénticas. */
export default function CondicionesPage() {
  const [featured1, featured2, ...rest] = diseases;

  return (
    <main className="relative mx-auto max-w-6xl px-4">
      <div className="relative min-h-[160px] overflow-hidden">
        <MotifField
          fragments={[
            { type: "ring", top: "-10%", right: "-2%", width: 110, height: 110, opacity: 0.16 },
            { type: "dots", top: "0%", left: "-3%", width: 90, height: 90, opacity: 0.13 },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Condiciones" }]} />
        <header className="relative mb-8">
          <h1 className="font-heading text-3xl font-semibold text-ink">Condiciones que tratamos</h1>
        </header>
      </div>

      <div className="grid gap-5 pb-6 sm:grid-cols-2">
        {[featured1, featured2].map((disease) => (
          <article key={disease.id} className="card-halo overflow-hidden">
            <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" />
            <div className="p-6">
              <h2 className="font-heading text-xl font-semibold text-ink">{disease.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 150)}...</p>
              <Link href={`/condiciones/${disease.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                Ver más
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((disease) => (
          <article key={disease.id} className="card-halo overflow-hidden">
            <CardImageHeader src={disease.image} alt={disease.name} />
            <div className="p-5">
              <h2 className="font-semibold text-ink">{disease.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 110)}...</p>
              <Link href={`/condiciones/${disease.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                Ver más
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
