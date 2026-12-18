import Image from "next/image";
import { doctor } from "@/data";

interface LogoProps {
  iconSize?: number;
  variant?: "default" | "inverted";
}

/**
 * Logo real: isotipo recortado (remolino dibujado a mano del vector
 * original) + nombre de marca como texto HTML real en Bodoni Moda itálica
 * — nunca agrandar la imagen completa del logo para que el texto se lea.
 * Sin nombre personal de médico en el intake: el nombre que se muestra es
 * la marca "Olimé Advanced Beauty Lab" misma.
 */
export default function Logo({ iconSize = 44, variant = "default" }: LogoProps) {
  const [brandMark, ...rest] = doctor.name.split(" ");
  const tagline = rest.join(" ");

  return (
    <span className="flex min-w-0 items-center gap-3">
      <span className="flex shrink-0 items-center" style={{ width: iconSize, height: iconSize }}>
        <Image
          src="/brand/logo-icon.png"
          alt=""
          width={iconSize}
          height={iconSize}
          className={`h-full w-full object-contain ${variant === "inverted" ? "brightness-0 invert" : ""}`}
          priority
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className={`font-heading truncate text-xl font-semibold italic sm:text-2xl ${variant === "inverted" ? "text-ink-foreground" : "text-ink"}`}>
          {brandMark}
        </span>
        <span className="truncate text-xs font-medium text-primary">{tagline}</span>
      </span>
    </span>
  );
}
