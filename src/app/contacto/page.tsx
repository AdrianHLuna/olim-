import type { Metadata } from "next";
import { MapPin, Clock, Phone } from "lucide-react";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";
import MotifField from "@/components/MotifField";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu valoración con ${doctor.name} en ${doctor.city}. Dirección, horario y mapa del laboratorio.`,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const loc = doctor.locations[0];
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola, me gustaría agendar una valoración en Olimé Advanced Beauty Lab."
  )}`;

  return (
    <main className="relative overflow-hidden pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <header className="relative mx-auto min-h-[180px] max-w-5xl px-4 pb-8">
        <MotifField
          fragments={[
            { type: "spiral", segment: "arcos", top: "-30px", right: "-10px", width: 140, height: 86, opacity: 0.16, tone: "primary" },
            { type: "dots", top: "-5px", left: "-20px", width: 90, height: 90, opacity: 0.12 },
            { type: "brush", bottom: "0px", right: "18%", width: 140, height: 36, opacity: 0.1, rotate: 8 },
          ]}
        />
        <h1 className="font-heading text-3xl font-semibold text-ink">Contacto</h1>
        <p className="mt-2 text-muted-foreground">Agenda tu valoración en nuestra sede en {doctor.city}.</p>
      </header>

      <MapFacade locations={doctor.locations} />

      <div className="mx-auto mt-10 grid max-w-5xl gap-5 px-4 sm:grid-cols-2">
        <div className="card-halo p-5">
          <h2 className="font-heading text-lg font-semibold text-ink">{loc.name}</h2>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {loc.address}
          </p>
          <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {loc.schedule}
          </p>
          <p className="mt-2 text-sm font-medium text-ink">Consulta de valoración: ${loc.consultationPrice.toLocaleString("es-MX")} MXN</p>
        </div>

        <div className="card-halo p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            Agendar valoración
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Tel/WhatsApp: {doctor.phone}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              WhatsApp
            </a>
            <a href={`tel:${doctor.phone}`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-ink">
              Llamar
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
