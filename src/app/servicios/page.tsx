import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MotifField from "@/components/MotifField";

export const metadata: Metadata = {
  title: "Tratamientos de Medicina Estética",
  description: "Catálogo completo de tratamientos faciales y corporales de medicina estética disponibles en Olimé Advanced Beauty Lab, CDMX.",
  alternates: { canonical: "/servicios" },
};

/** Categorías reales del menú de tratamientos de Olimé (no inferidas) —
 * cada id se asigna a su categoría exacta tal como la maneja el laboratorio. */
const CATEGORY_ORDER = ["Bioestimuladores", "Faciales", "Inyectables", "Aparatología Facial", "Peelings", "Microneedling", "Corporales"];

const CATEGORY_BY_ID: Record<string, string> = {
  "sv-bioestim-juvelook": "Bioestimuladores",
  "sv-bioestim-radiesse": "Bioestimuladores",
  "sv-bioestim-sculptra": "Bioestimuladores",

  "sv-hidrodermo-limpieza": "Faciales",
  "sv-hidrodermo-seca": "Faciales",
  "sv-hidrodermo-grasa": "Faciales",
  "sv-hidrodermo-hiperpigmentacion": "Faciales",
  "sv-espiculas-acne": "Faciales",
  "sv-espiculas-despigmentante": "Faciales",
  "sv-espiculas-antiedad": "Faciales",

  "sv-profhilo": "Inyectables",
  "sv-mesoterapia-periocular-amber": "Inyectables",
  "sv-mesoterapia-periocular-nctf": "Inyectables",
  "sv-pdrn-remedium": "Inyectables",
  "sv-luhilo": "Inyectables",
  "sv-filler-rejeunesse": "Inyectables",
  "sv-filler-restylane": "Inyectables",
  "sv-toxina-botulinica": "Inyectables",
  "sv-toxina-bruxismo": "Inyectables",
  "sv-lipoenzimas-rostro": "Inyectables",

  "sv-radiofrecuencia-facial": "Aparatología Facial",
  "sv-hifu-tercio-inferior": "Aparatología Facial",
  "sv-hifu-periocular": "Aparatología Facial",
  "sv-hifu-tercio-superior": "Aparatología Facial",
  "sv-hifu-full-face": "Aparatología Facial",
  "sv-hifu-full-face-cuello": "Aparatología Facial",
  "sv-hifu-cuello": "Aparatología Facial",
  "sv-hifu-papada": "Aparatología Facial",
  "sv-rf-activo": "Aparatología Facial",
  "sv-rf-fraccionada-periocular": "Aparatología Facial",
  "sv-rf-fraccionada-facial": "Aparatología Facial",

  "sv-peeling-phen-tca": "Peelings",
  "sv-peeling-periocular": "Peelings",
  "sv-peeling-melanostop": "Peelings",
  "sv-peeling-grasa-acne": "Peelings",
  "sv-peeling-iluminador": "Peelings",
  "sv-peeling-antimanchas": "Peelings",
  "sv-peeling-antienvejecimiento": "Peelings",
  "sv-peeling-cosmelan": "Peelings",
  "sv-peeling-kojico": "Peelings",

  "sv-microneedling-exosomas-facial": "Microneedling",
  "sv-microneedling-exosomas-capilar": "Microneedling",
  "sv-microneedling-pdrn": "Microneedling",
  "sv-microneedling-cocktail-boost": "Microneedling",
  "sv-microneedling-hidratante": "Microneedling",
  "sv-microneedling-peptidos-cobre": "Microneedling",
  "sv-microneedling-periocular-despigmentante": "Microneedling",

  "sv-hifu-abdomen-completo": "Corporales",
  "sv-hifu-abdomen-inferior": "Corporales",
  "sv-hifu-abdomen-flancos": "Corporales",
  "sv-hifu-brazos": "Corporales",
  "sv-hifu-chaparreras": "Corporales",
  "sv-hifu-espalda-baja": "Corporales",
  "sv-hifu-espalda-alta": "Corporales",
  "sv-hifu-espalda-completa": "Corporales",
  "sv-hifu-flancos": "Corporales",
  "sv-hifu-gluteos": "Corporales",
  "sv-hifu-muslos-completos": "Corporales",
  "sv-hifu-muslos-internos": "Corporales",
  "sv-rf-abdomen-completo": "Corporales",
  "sv-rf-brazos": "Corporales",
  "sv-rf-chaparreras": "Corporales",
  "sv-rf-espalda-completa": "Corporales",
  "sv-rf-muslos-completos": "Corporales",
  "sv-rf-muslos-internos": "Corporales",
  "sv-rfultra-abdomen-completo": "Corporales",
  "sv-rfultra-brazos": "Corporales",
  "sv-rfultra-chaparreras": "Corporales",
  "sv-rfultra-espalda-completa": "Corporales",
  "sv-rfultra-muslos-completos": "Corporales",
  "sv-rfultra-muslos-internos": "Corporales",
  "sv-lipoenzimas-corporal": "Corporales",
  "sv-ultracav-abdomen-completo": "Corporales",
  "sv-ultracav-brazos": "Corporales",
  "sv-ultracav-chaparreras": "Corporales",
  "sv-ultracav-espalda-completa": "Corporales",
  "sv-ultracav-muslos-completos": "Corporales",
  "sv-ultracav-muslos-internos": "Corporales",
};

/** Índice tipográfico agrupado por categoría real del menú, sin miniatura
 * de imagen — cada tratamiento es una fila de texto con su duración. */
export default function ServiciosPage() {
  const groups = CATEGORY_ORDER.map((cat) => ({
    title: cat,
    items: services.filter((s) => CATEGORY_BY_ID[s.id] === cat),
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
        <header className="relative mb-6">
          <h1 className="font-heading text-3xl font-semibold text-ink">Tratamientos</h1>
          <p className="mt-2 text-sm text-muted-foreground">Catálogo completo, organizado por categoría — {services.length} tratamientos.</p>
        </header>
      </div>

      <nav aria-label="Categorías" className="mb-10 flex flex-wrap gap-2 text-sm">
        {groups.map((g) => (
          <a key={g.title} href={`#${g.title.replace(/\s+/g, "-").toLowerCase()}`} className="rounded-full border border-border px-4 py-2 text-ink hover:border-primary hover:text-primary">
            {g.title}
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <section key={group.title} id={group.title.replace(/\s+/g, "-").toLowerCase()} className="mb-10 scroll-mt-24">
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
