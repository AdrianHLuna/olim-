import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MotifField from "@/components/MotifField";

export const metadata: Metadata = {
  title: "Tratamientos de Medicina Estética",
  description: "Catálogo de tratamientos faciales y corporales de medicina estética disponibles en Olimé Advanced Beauty Lab, CDMX.",
  alternates: { canonical: "/servicios" },
};

const AREA_BY_ID: Record<string, string> = {
  "sv-toxina-botulinica": "Rostro",
  "sv-rellenos-acido-hialuronico": "Rostro",
  "sv-bioestimuladores-colageno": "Rostro",
  "sv-hifu": "Rostro",
  "sv-hilos-tensores": "Rostro",
  "sv-tratamiento-ojeras": "Ojeras y Mirada",
  "sv-biomicroneedling-sqt": "Piel",
  "sv-peeling-quimico": "Piel",
  "sv-mesoterapia-skinbooster": "Piel",
  "sv-lipolisis-criolipolisis": "Corporal",
};
const AREA_ORDER = ["Rostro", "Ojeras y Mirada", "Piel", "Corporal"];

/** Índice tipográfico agrupado por zona real, sin miniatura de imagen —
 * cada tratamiento es una fila de texto con su duración, nunca la fila
 * imagen-izquierda+texto usada en otras páginas del proyecto. */
export default function ServiciosPage() {
  const groups = AREA_ORDER.map((area) => ({
    title: area,
    items: services.filter((s) => AREA_BY_ID[s.id] === area),
  })).filter((g) => g.items.length > 0);

  return (
    <main className="relative mx-auto max-w-3xl px-4 pb-20">
      <div className="relative min-h-[170px] overflow-hidden">
        <MotifField
          fragments={[
            { type: "spiral", segment: "arcos", top: "-12%", right: "-4%", width: 130, height: 81, opacity: 0.15 },
            { type: "brush", bottom: "0%", left: "2%", width: 140, height: 36, opacity: 0.11, flip: true },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Tratamientos" }]} />
        <header className="relative mb-10">
          <h1 className="font-heading text-3xl font-semibold text-ink">Tratamientos</h1>
        </header>
      </div>

      {groups.map((group) => (
        <section key={group.title} className="mb-10">
          <h2 className="font-heading text-lg font-semibold text-ink">{group.title}</h2>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {group.items.map((service) => (
              <Link
                key={service.id}
                href={`/servicios/${service.slug}`}
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary"
              >
                <div className="min-w-0">
                  <h3 className="font-heading font-medium text-ink">{service.name}</h3>
                  <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{service.description}</p>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">{service.duration}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
