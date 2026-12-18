import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import MedicalReviewByline from "@/components/MedicalReviewByline";
import IconCardList from "@/components/IconCardList";
import FaqAccordion from "@/components/FaqAccordion";
import EntityThumb from "@/components/EntityThumb";
import MotifField from "@/components/MotifField";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: {
      title: symptom.seo.title,
      description: symptom.seo.description,
      url: `/sintomas/${symptom.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas", href: "/sintomas" }, { label: symptom.name }]} />

      <div className="mx-auto mb-8 max-w-5xl overflow-hidden px-4">
        <div className="overflow-hidden rounded-[10px_34px_10px_34px]">
          <CardImageHeader src={symptom.image} alt={symptom.name} aspect="video" />
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-20 lg:grid-cols-[0.8fr_1.6fr]">
        <DetailSidebar entityContext={symptom.name.toLowerCase()} />

        <article className="relative overflow-hidden">
          <MotifField fragments={[{ type: "ring", top: "-18px", right: "-4px", width: 90, height: 90, opacity: 0.15, tone: "primary" }]} />
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{symptom.name}</h1>
          {symptom.colloquialNames && symptom.colloquialNames.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">También se describe como: {symptom.colloquialNames.join(", ")}</p>
          )}
          <div className="mt-4">
            <MedicalReviewByline lastReviewed={symptom.lastReviewed} />
          </div>

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Qué es {symptom.name.toLowerCase()}?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{symptom.description}</p>
          </section>

          <AlarmSignsSection signs={symptom.alarmSigns} />

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Causas posibles</h2>
            <div className="mt-3">
              <IconCardList items={symptom.causes} icon={AlertCircle} />
            </div>
          </section>

          <section className="card-halo mt-8 p-5">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Por qué consultar?</h2>
            <p className="mt-2 text-muted-foreground">{symptom.whyConsult}</p>
          </section>

          {symptom.faqs && symptom.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
              <div className="mt-3">
                <FaqAccordion faqs={symptom.faqs} />
              </div>
            </section>
          )}

          {relatedConditions.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Relacionados</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedConditions.map((d) => (
                  <EntityThumb key={d.id} href={`/condiciones/${d.slug}` as Route} name={d.name} image={d.image} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <FloatingButtons context={symptom.name.toLowerCase()} />
    </>
  );
}
