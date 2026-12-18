import { Phone } from "lucide-react";
import { doctor } from "@/data";

interface DetailSidebarProps {
  entityContext: string;
}

/**
 * Columna lateral fija con la acción de agendar — nunca la franja
 * horizontal bajo el Hero ni la columna única sin sidebar; aquí el
 * sidebar SÍ existe, como inversión deliberada del patrón de otros sitios
 * del registro.
 */
export default function DetailSidebar({ entityContext }: DetailSidebarProps) {
  const loc = doctor.locations[0];
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, vi su página sobre ${entityContext} y me gustaría agendar una valoración en Olimé Advanced Beauty Lab.`
  )}`;

  return (
    <div className="card-halo p-5 lg:sticky lg:top-28">
      <p className="text-sm font-semibold text-ink">{doctor.name}</p>
      <p className="mt-1 text-xs text-muted-foreground">{loc.city}</p>
      <div className="mt-4 flex flex-col gap-2">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
        >
          Agendar por WhatsApp
        </a>
        <a href={`tel:${doctor.phone}`} className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-ink">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>
      </div>
      <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
        <p>{loc.address}</p>
        <p className="mt-1">{loc.schedule}</p>
      </div>
    </div>
  );
}
