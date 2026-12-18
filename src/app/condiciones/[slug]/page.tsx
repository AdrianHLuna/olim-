import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { AlertCircle, Activity, ShieldAlert, Sparkles } from "lucide-react";
import { diseases, services, symptoms } from "@/data";
import { generateDiseaseSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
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
  return diseases.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/condiciones/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) return {};

  return {
    title: disease.seo.title,
    description: disease.seo.description,
    keywords: disease.seo.keywords,
    alternates: { canonical: `/condiciones/${disease.slug}` },
    openGraph: {
      title: disease.seo.title,
      description: disease.seo.description,
      url: `/condiciones/${disease.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function DiseasePage(props: PageProps<"/condiciones/[slug]">) {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) notFound();

  const relatedServices = services.filter((s) => disease.relatedServices?.includes(s.id));
  const relatedSymptoms = symptoms.filter((s) => disease.relatedSymptoms?.includes(s.id));

  return (
    <>
      <StructuredData data={generateDiseaseSchemas(disease)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Condiciones", href: "/condiciones" }, { label: disease.name }]} />

      <div className="mx-auto mb-8 max-w-5xl overflow-hidden px-4">
        <div className="overflow-hidden rounded-[10px_34px_10px_34px]">
          <CardImageHeader src={disease.image} alt={disease.name} aspect="video" />
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-20 lg:grid-cols-[0.8fr_1.6fr]">
        <DetailSidebar entityContext={disease.name.toLowerCase()} />

        <article className="relative overflow-hidden">
          <MotifField fragments={[{ type: "spiral", segment: "arcos", top: "-20px", right: "-20px", width: 95, height: 59, opacity: 0.14 }]} />
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{disease.name}</h1>
          {disease.colloquialNames && disease.colloquialNames.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">También conocida como: {disease.colloquialNames.join(", ")}</p>
          )}
          <div className="mt-4">
            <MedicalReviewByline lastReviewed={disease.lastReviewed} />
          </div>

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Qué es {disease.name.toLowerCase()}?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{disease.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Síntomas</h2>
            <div className="mt-3">
              <IconCardList items={disease.symptoms} icon={Activity} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Causas</h2>
            <div className="mt-3">
              <IconCardList items={disease.causes} icon={AlertCircle} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Factores de riesgo</h2>
            <div className="mt-3">
              <IconCardList items={disease.riskFactors} icon={ShieldAlert} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Tratamientos</h2>
            <div className="mt-3">
              <IconCardList items={disease.treatments} icon={Sparkles} />
            </div>
          </section>

          {disease.faqs && disease.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
              <div className="mt-3">
                <FaqAccordion faqs={disease.faqs} />
              </div>
            </section>
          )}

          {(relatedServices.length > 0 || relatedSymptoms.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Relacionados</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedServices.map((s) => (
                  <EntityThumb key={s.id} href={`/servicios/${s.slug}` as Route} name={s.name} image={s.image} />
                ))}
                {relatedSymptoms.map((s) => (
                  <EntityThumb key={s.id} href={`/sintomas/${s.slug}` as Route} name={s.name} image={s.image} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <FloatingButtons context={disease.name.toLowerCase()} />
    </>
  );
}
