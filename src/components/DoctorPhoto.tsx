"use client";

import Image from "next/image";
import { useState } from "react";
import { UserRound } from "lucide-react";

interface DoctorPhotoProps {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Espacio para la foto grande de la responsable sanitaria — SIEMPRE
 * reservado en el Hero y en "Sobre Olimé", exista o no una foto real
 * todavía. Marco "halo": una esquina de radio grande (eco del gancho del
 * remolino real), sombra suave tintada — nunca el radio uniforme plano de
 * otros sitios del proyecto.
 */
export default function DoctorPhoto({ src, alt, className = "" }: DoctorPhotoProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`card-halo flex h-full w-full items-center justify-center overflow-hidden bg-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <UserRound className="h-16 w-16 text-ink/25" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`card-halo relative h-full w-full overflow-hidden bg-surface ${className}`}>
      <Image src={src as string} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" onError={() => setFailed(true)} />
    </div>
  );
}
