"use client";

import { Phone } from "lucide-react";
import { doctor } from "@/data";
import { trackEvent } from "@/lib/analytics";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.86 11.86 0 0 0 5.78 1.47h.005c6.58 0 11.92-5.34 11.92-11.92C23.965 5.34 18.62 0 12.04 0zm0 21.75h-.005a9.82 9.82 0 0 1-5.005-1.37l-.36-.213-3.71.97.99-3.615-.235-.372a9.8 9.8 0 0 1-1.5-5.238c0-5.44 4.43-9.87 9.875-9.87 2.638 0 5.117 1.03 6.982 2.896a9.81 9.81 0 0 1 2.888 6.982c0 5.44-4.43 9.83-9.87 9.83z" />
    </svg>
  );
}

/** Barra inferior móvil: píldora flotante, split 50/50, ícono apilado sobre la etiqueta. */
export default function StickyBottomNav() {
  const cleanWhatsapp = doctor.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent("Hola, me gustaría agendar una valoración en Olimé Advanced Beauty Lab.");

  return (
    <div
      className="fixed inset-x-4 bottom-4 z-50 flex overflow-hidden rounded-[10px_30px_10px_30px] border border-border bg-surface shadow-[0_10px_30px_-10px_rgba(31,59,50,0.35)] md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${doctor.phone}`}
        onClick={() => trackEvent("clic_llamar", { source: "sticky_nav" })}
        className="flex min-h-[56px] w-1/2 flex-col items-center justify-center gap-0.5 py-2 text-ink"
      >
        <Phone size={17} aria-hidden="true" />
        <span className="text-xs font-semibold">Llamar</span>
      </a>
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("clic_whatsapp", { source: "sticky_nav" })}
        className="flex min-h-[56px] w-1/2 flex-col items-center justify-center gap-0.5 border-l border-border bg-primary py-2 text-primary-foreground"
      >
        <WhatsAppIcon className="h-[17px] w-[17px]" />
        <span className="text-xs font-semibold">WhatsApp</span>
      </a>
    </div>
  );
}
