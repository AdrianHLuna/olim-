import { Phone } from "lucide-react";
import { doctor } from "@/data";

interface DetailActionBarProps {
  entityContext: string;
}

/**
 * Franja de acción horizontal bajo la imagen del Hero de cada vista
 * dedicada — contenido principal en una sola columna ancha debajo, sin
 * sidebar lateral persistente.
 */
export default function DetailActionBar({ entityContext }: DetailActionBarProps) {
  const loc = doctor.locations[0];
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, vi su página sobre ${entityContext} y me gustaría agendar una valoración en Olimé Advanced Beauty Lab.`
  )}`;

  return (
    <div className="card-halo flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{doctor.name}</p>
        <p className="text-xs text-muted-foreground">{loc.city}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a href={`tel:${doctor.phone}`} className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-ink">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Agendar por WhatsApp
        </a>
      </div>
    </div>
  );
}
