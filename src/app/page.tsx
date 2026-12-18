import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import CardImageHeader from "@/components/CardImageHeader";
import MotifField from "@/components/MotifField";
import AnimatedStat from "@/components/AnimatedStat";
import DoctorPhoto from "@/components/DoctorPhoto";
import CredentialsGrid from "@/components/CredentialsGrid";
import { MessageCircle, Phone } from "lucide-react";

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const homeDiseaseIds = ["d-fotoenvejecimiento", "d-ojeras-estructurales", "d-melasma", "d-laxitud-facial"];
const homeDiseases = homeDiseaseIds.map((id) => diseaseById.get(id)!).filter(Boolean);

const serviceById = new Map(services.map((s) => [s.id, s]));
const homeServiceIds = [
  "sv-toxina-botulinica",
  "sv-filler-rejeunesse",
  "sv-hifu-full-face",
  "sv-peeling-cosmelan",
  "sv-microneedling-exosomas-facial",
  "sv-ultracav-abdomen-completo",
];
const homeServices = homeServiceIds.map((id) => serviceById.get(id)!).filter(Boolean);

const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const homeSymptomIds = [
  "sy-lineas-expresion",
  "sy-ojeras-oscuras",
  "sy-manchas-faciales",
  "sy-armonizacion-facial",
  "sy-papada-flacida",
  "sy-textura-irregular",
];
const homeSymptoms = homeSymptomIds.map((id) => symptomById.get(id)!).filter(Boolean);

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola, me gustaría agendar una valoración en Olimé Advanced Beauty Lab."
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero "portada editorial": encabezado centrado (kicker + wordmark
          enorme + regla fina), seguido de un banner de foto ancho con la
          acción flotando como ficha de pie de foto sobre la esquina —
          composición apilada, no la división en columnas texto/foto. */}
      <section className="relative overflow-hidden bg-background px-4 pb-16 pt-14">
        <MotifField
          fragments={[
            { type: "spiral", segment: "full", top: "0%", right: "-2%", width: 170, height: 180, opacity: 0.18 },
            { type: "ring", top: "4%", left: "2%", width: 100, height: 100, opacity: 0.15 },
            { type: "dots", bottom: "2%", right: "6%", width: 110, height: 110, opacity: 0.12, tone: "primary" },
          ]}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="font-heading text-lg italic text-primary">{doctor.specialistTitle}</p>
          <h1 className="font-heading mt-3 text-5xl font-semibold italic leading-[1.05] text-ink sm:text-6xl">{doctor.name}</h1>
          <p className="mt-4 text-base font-medium text-ink/70">{doctor.subspecialty} · {doctor.city}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-border" aria-hidden="true" />
        </div>

        <div className="relative mx-auto mt-10 max-w-4xl">
          <div className="aspect-[16/8] w-full">
            <DoctorPhoto src={doctor.photo} alt={doctor.name} />
          </div>
          <div className="card-halo mx-4 -mt-10 flex max-w-sm flex-wrap items-center gap-3 bg-surface p-5 sm:mx-8 md:-mt-12">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-[8px_22px_8px_22px] bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Agendar valoración
            </a>
            <a href={`tel:${doctor.phone}`} className="flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar
            </a>
          </div>
        </div>
      </section>

      {/* Cifras — fila con reglas verticales, alineada a la izquierda, no la
          grilla centrada de 2 columnas. */}
      {doctor.stats && doctor.stats.length > 0 && (
        <section className="border-y border-border bg-ink px-4 py-7 text-ink-foreground">
          <div className="mx-auto flex max-w-4xl flex-wrap gap-x-10 gap-y-4">
            {doctor.stats.map((stat, i) => (
              <div key={i} className={i > 0 ? "border-l border-ink-foreground/20 pl-10" : ""}>
                <AnimatedStat value={stat.value} label={stat.label} />
                <p className="mt-1 text-sm opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sobre Olimé — columna de foto fija a la izquierda (retrato alto,
          no banner ancho), contenido a la derecha — disposición invertida
          respecto al patrón banner-arriba/una-columna. */}
      <section aria-labelledby="about-heading" className="relative overflow-hidden px-4 py-20">
        <MotifField
          fragments={[
            { type: "ring", top: "6%", right: "-3%", width: 120, height: 120, opacity: 0.16 },
            { type: "brush", bottom: "4%", left: "3%", width: 160, height: 42, opacity: 0.13, flip: true },
          ]}
        />
        <div className="relative mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="aspect-[4/5] w-full">
              <DoctorPhoto src={doctor.photo} alt={doctor.name} />
            </div>
          </div>
          <div>
            <h2 id="about-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Sobre {doctor.name}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{doctor.bio}</p>
            {doctor.philosophy && <p className="font-heading mt-6 text-lg italic text-ink/90">{doctor.philosophy}</p>}

            <h3 className="mt-10 font-heading text-lg font-semibold text-ink">Certificaciones y formación</h3>
            <div className="mt-5">
              <CredentialsGrid certifications={doctor.certifications} education={doctor.education} />
            </div>
          </div>
        </div>
      </section>

      {/* Condiciones: franja editorial con filas alternadas imagen/texto,
          nunca el carrusel horizontal con desfase. */}
      <section aria-labelledby="diseases-heading" className="relative overflow-hidden border-y border-border bg-muted/30 py-16">
        <MotifField
          fragments={[
            { type: "dots", top: "-4%", left: "2%", width: 120, height: 120, opacity: 0.15 },
            { type: "ring", bottom: "-6%", right: "-2%", width: 140, height: 140, opacity: 0.16, tone: "primary" },
          ]}
        />
        <div className="relative mx-auto max-w-5xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Condiciones que tratamos
            </h2>
            <Link href="/condiciones" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-10 space-y-8">
            {homeDiseases.map((disease, i) => (
              <article key={disease.id} className={`flex flex-col gap-5 sm:items-center sm:gap-8 ${i % 2 === 1 ? "sm:flex-row-reverse" : "sm:flex-row"}`}>
                <div className="w-full overflow-hidden rounded-[10px_34px_10px_34px] sm:w-2/5">
                  <CardImageHeader src={disease.image} alt={disease.name} aspect="4/3" />
                </div>
                <div className="sm:w-3/5">
                  <h3 className="font-heading text-xl font-semibold text-ink">{disease.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{disease.description.slice(0, 160)}…</p>
                  <Link href={`/condiciones/${disease.slug}`} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                    Ver más
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tratamientos: galería de fichas con el nombre sobre la imagen,
          enlace directo a la ficha — nunca el acordeón que expande in situ. */}
      <section aria-labelledby="services-heading" className="py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Tratamientos
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <Link
                key={service.id}
                href={`/servicios/${service.slug}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-[10px_34px_10px_34px] bg-muted"
              >
                <CardImageHeader src={service.image} alt={service.name} aspect="4/3" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <p className="font-heading absolute inset-x-4 bottom-4 text-lg font-semibold text-ink-foreground">{service.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Síntomas: lista tipográfica de dos columnas, nunca la nube de pills. */}
      <section aria-labelledby="symptoms-heading" className="relative overflow-hidden border-y border-border bg-muted/30 py-16">
        <MotifField
          fragments={[
            { type: "ring", top: "-3%", right: "-3%", width: 125, height: 125, opacity: 0.16, tone: "primary" },
            { type: "dots", bottom: "-5%", left: "-2%", width: 115, height: 115, opacity: 0.13 },
          ]}
        />
        <div className="relative mx-auto max-w-3xl px-4">
          <h2 id="symptoms-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
            Lo que sientes o notas
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {homeSymptoms.map((symptom) => (
              <li key={symptom.id} className="border-b border-border pb-3">
                <Link href={`/sintomas/${symptom.slug}`} className="flex items-center justify-between gap-3 text-ink transition-colors hover:text-primary">
                  <span className="font-medium">{symptom.name}</span>
                  <span aria-hidden="true" className="text-primary">+</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/sintomas" className="mt-6 inline-block text-sm font-medium text-primary hover:underline">
            Ver todos los síntomas
          </Link>
        </div>
      </section>

      {/* Precio y forma de pago — división en dos, precio a la izquierda,
          métodos como lista a la derecha, nunca la pila de chips centrada. */}
      <section aria-labelledby="payment-heading" className="relative overflow-hidden py-16">
        <MotifField fragments={[{ type: "brush", top: "4%", right: "6%", width: 150, height: 40, opacity: 0.12, rotate: 8 }]} />
        <div className="relative mx-auto grid max-w-3xl gap-8 px-4 sm:grid-cols-2">
          <div>
            <h2 id="payment-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Valoración
            </h2>
            <p className="font-heading mt-3 text-4xl font-semibold text-primary">${doctor.consultationPrice.toLocaleString("es-MX")} MXN</p>
            <p className="mt-2 text-sm text-muted-foreground">Se toma a cuenta si se agenda un tratamiento.</p>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-ink">Forma de pago</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {doctor.paymentMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
            {doctor.financing && (
              <p className="mt-4 text-sm text-muted-foreground">
                {doctor.financing.note}
                {doctor.financing.maxMonths ? ` (hasta ${doctor.financing.maxMonths} meses)` : ""}.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Cierre editorial — fondo claro, no la franja oscura de cierre. */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden border-t border-border px-4 py-24 text-center">
        <MotifField
          fragments={[{ type: "spiral", segment: "gota", top: "-10%", left: "32%", width: 220, height: 220, opacity: 0.1, rotate: 4 }]}
        />
        <div className="relative mx-auto max-w-xl">
          <h2 id="cta-heading" className="font-heading text-3xl font-semibold italic text-ink sm:text-4xl">
            Agenda tu valoración en Olimé
          </h2>
          <p className="mt-3 text-muted-foreground">Medicina estética personalizada, basada en evidencia, en {doctor.city}.</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-[10px_28px_10px_28px] bg-primary px-8 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Agendar por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
