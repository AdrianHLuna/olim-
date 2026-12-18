"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import type { MedicalService } from "@/types/schema";
import CardImageHeader from "@/components/CardImageHeader";

interface ServicesAccordionProps {
  services: MedicalService[];
}

function ServiceMiniThumb({ src }: { src?: string }) {
  const [failed, setFailed] = useState(!src);

  return (
    <span className="relative hidden h-10 w-16 shrink-0 overflow-hidden rounded-[10px] border border-border/60 bg-muted sm:block" aria-hidden="true">
      {failed ? (
        <span className="flex h-full w-full items-center justify-center">
          <Sparkles className="h-4 w-4 text-ink/25" />
        </span>
      ) : (
        <Image src={src as string} alt="" fill className="object-cover" sizes="64px" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

/**
 * Vista previa de Tratamientos en Home: acordeón que expande cada fila IN
 * SITU (imagen + descripción + ficha técnica + CTA).
 */
export default function ServicesAccordion({ services }: ServicesAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);

  return (
    <div className="card-halo divide-y divide-border overflow-hidden">
      {services.map((service) => {
        const open = openId === service.id;
        const specs = [
          { label: "Duración", value: service.duration },
          { label: "Anestesia", value: service.anesthesiaType },
          { label: "Recuperación", value: service.recoveryTime },
        ].filter((s) => s.value);

        return (
          <div key={service.id} className="px-5 sm:px-6">
            <button
              type="button"
              onClick={() => setOpenId(open ? null : service.id)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-4 text-left sm:py-5"
            >
              <span className="font-heading text-lg font-medium text-ink">{service.name}</span>
              <span className="flex shrink-0 items-center gap-3">
                {!open && <ServiceMiniThumb src={service.image} />}
                <Plus className={`h-5 w-5 shrink-0 text-primary transition-transform ${open ? "rotate-45" : ""}`} aria-hidden="true" />
              </span>
            </button>
            {open && (
              <div className="animate-panel-in pb-6">
                <div className="grid gap-5 sm:grid-cols-[240px_1fr] sm:items-start">
                  <div className="overflow-hidden rounded-[16px]">
                    <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    {specs.length > 0 && (
                      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {specs.map((spec) => (
                          <div key={spec.label} className="flex gap-1.5">
                            <dt className="text-muted-foreground">{spec.label}:</dt>
                            <dd className="font-medium text-ink">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <Link href={`/servicios/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                      Ver ficha completa
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
