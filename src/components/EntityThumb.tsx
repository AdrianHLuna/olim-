"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { Route } from "next";

interface EntityThumbProps {
  href: Route;
  name: string;
  image?: string;
}

/** Tarjeta de "Relacionados" con miniatura real (con fallback de marca). */
export default function EntityThumb({ href, name, image }: EntityThumbProps) {
  const [failed, setFailed] = useState(!image);

  return (
    <Link href={href} className="card-halo flex items-center gap-3 overflow-hidden p-3 transition-colors hover:border-primary">
      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[14px] bg-muted">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center">
            <Sparkles className="h-5 w-5 text-ink/25" aria-hidden="true" />
          </div>
        ) : (
          <Image src={image as string} alt="" fill className="object-cover" sizes="80px" onError={() => setFailed(true)} />
        )}
      </div>
      <p className="text-sm font-medium text-ink">{name}</p>
    </Link>
  );
}
