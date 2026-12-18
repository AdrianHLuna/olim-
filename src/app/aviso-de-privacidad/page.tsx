import type { Metadata } from "next";
import { doctor } from "@/data";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description: "Aviso de privacidad de Olimé Advanced Beauty Lab.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default function AvisoDePrivacidadPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-heading text-3xl font-semibold text-ink">Aviso de Privacidad</h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Responsable</h2>
          <p className="mt-2">
            {doctor.name}, con domicilio en {doctor.city}, {doctor.state}, es responsable del tratamiento de los
            datos personales que nos proporciones, de conformidad con la Ley Federal de Protección de Datos
            Personales en Posesión de los Particulares.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Datos que recabamos</h2>
          <p className="mt-2">
            Recabamos datos de contacto (nombre, teléfono) únicamente cuando nos escribes directamente por
            WhatsApp o nos llamas para agendar una valoración. Este sitio no utiliza formularios de contacto ni
            recaba datos de salud a través de la página web.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Finalidad</h2>
          <p className="mt-2">
            Los datos de contacto se utilizan exclusivamente para coordinar citas, confirmar valoraciones y dar
            seguimiento a tratamientos solicitados.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Cookies y Analítica</h2>
          <p className="mt-2">
            Este sitio puede usar cookies de análisis (como Google Analytics) para entender el uso general del
            sitio. Al ingresar verás un banner para aceptar o rechazar estas cookies; tu elección se respeta de
            inmediato.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Derechos ARCO</h2>
          <p className="mt-2">
            Puedes ejercer tus derechos de acceso, rectificación, cancelación u oposición al tratamiento de tus
            datos personales escribiendo directamente por WhatsApp al {doctor.whatsapp}.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ink">Cambios al aviso de privacidad</h2>
          <p className="mt-2">
            Este aviso puede actualizarse periódicamente. Cualquier cambio será publicado en esta misma página.
          </p>
        </section>
      </div>
    </main>
  );
}
