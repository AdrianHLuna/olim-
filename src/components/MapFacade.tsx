"use client";

import { useEffect, useState } from "react";

interface Location {
  name: string;
  address: string;
}

interface MapFacadeProps {
  locations: Location[];
}

/** Mapa de Google real e interactivo desde la primera carga — sin loading="lazy". */
export default function MapFacade({ locations }: MapFacadeProps) {
  const [frameKey, setFrameKey] = useState(0);
  const loc = locations[0];
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

  useEffect(() => {
    let removeListener: (() => void) | undefined;
    const watchDpr = () => {
      const media = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      const onChange = () => {
        removeListener?.();
        setFrameKey((k) => k + 1);
        watchDpr();
      };
      media.addEventListener("change", onChange);
      removeListener = () => media.removeEventListener("change", onChange);
    };
    watchDpr();
    return () => removeListener?.();
  }, []);

  return (
    <div className="relative h-[360px] w-full overflow-hidden bg-muted sm:h-[420px] md:h-[60vh]">
      <iframe
        key={`${loc.name}-${frameKey}`}
        src={mapsEmbedUrl}
        width="100%"
        height="100%"
        allowFullScreen
        className="absolute inset-0 block h-full w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Ubicación: ${loc.name}`}
      />
    </div>
  );
}
