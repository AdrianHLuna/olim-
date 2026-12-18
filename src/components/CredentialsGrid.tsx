import Image from "next/image";
import type { Certification, Education } from "@/types/schema";

interface CredentialsGridProps {
  certifications: Certification[];
  education: Education[];
}

/** Extrae una sigla corta de un nombre de curso/credencial cuando no hay
 * logo real de la institución que lo emite (p. ej. "Formación
 * complementaria") — nunca se deja un espacio vacío ni un texto genérico. */
function acronymOf(name: string): string {
  const parenMatch = name.match(/\(([^)]+)\)/);
  if (parenMatch) return parenMatch[1];
  const words = name.split(" ").filter((w) => w.length > 2);
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function CredentialCard({ title, institution, logo }: { title: string; institution: string; logo?: string }) {
  return (
    <div className="card-halo flex items-center gap-4 p-4">
      <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-surface">
        {logo ? (
          <Image src={logo} alt={institution} width={72} height={48} className="h-full w-full object-contain p-1" />
        ) : (
          <span className="font-heading text-sm font-bold text-primary">{acronymOf(institution)}</span>
        )}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-snug text-ink">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{institution}</p>
      </div>
    </div>
  );
}

/**
 * Certificaciones y formación con el logo real de cada institución emisora
 * siempre que exista (nunca una píldora de texto diminuta) — cuando no hay
 * logo real disponible, se muestra la sigla correcta de forma prominente
 * en vez de dejarlo en blanco o genérico.
 */
export default function CredentialsGrid({ certifications, education }: CredentialsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {education.map((e, i) => (
        <CredentialCard key={`edu-${i}`} title={e.degree} institution={e.institution} logo={e.logo} />
      ))}
      {certifications.map((c, i) => (
        <CredentialCard key={`cert-${i}`} title={c.name} institution={c.institution} logo={c.logo} />
      ))}
    </div>
  );
}
