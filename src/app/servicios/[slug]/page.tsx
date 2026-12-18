import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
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
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/servicios/${service.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedConditions = diseases.filter((d) => service.relatedConditions?.includes(d.id));

  const specs = [
    { label: "Duración", value: service.duration },
    { label: "Anestesia", value: service.anesthesiaType },
    { label: "Recuperación", value: service.recoveryTime },
  ].filter((s) => s.value);

  return (
    <>
      <StructuredData data={generateServiceSchemas(service)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Tratamientos", href: "/servicios" }, { label: service.name }]} />

      <div className="mx-auto mb-8 max-w-5xl overflow-hidden px-4">
        <div className="overflow-hidden rounded-[10px_34px_10px_34px]">
          <CardImageHeader src={service.image} alt={service.name} aspect="video" />
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-20 lg:grid-cols-[0.8fr_1.6fr]">
        <DetailSidebar entityContext={service.name.toLowerCase()} />

        <article className="relative overflow-hidden">
          <MotifField fragments={[{ type: "spiral", segment: "gota", top: "-20px", right: "-24px", width: 90, height: 70, opacity: 0.14 }]} />
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{service.name}</h1>
          <div className="mt-4">
            <MedicalReviewByline lastReviewed={service.lastReviewed} />
          </div>

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿En qué consiste?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{service.longDescription}</p>
          </section>

          {specs.length > 0 && (
            <section className="card-halo mt-8 p-5">
              <h2 className="font-heading text-xl font-semibold text-ink">Ficha técnica</h2>
              <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="font-medium text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Beneficios</h2>
            <div className="mt-3">
              <IconCardList items={service.benefits} icon={CheckCircle2} />
            </div>
          </section>

          {service.postOpRecommendations.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold text-ink">Recomendaciones posteriores</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {service.postOpRecommendations.map((rec, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
              <div className="mt-3">
                <FaqAccordion faqs={service.faqs} />
              </div>
            </section>
          )}

          {relatedConditions.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Para qué condiciones ayuda</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedConditions.map((d) => (
                  <EntityThumb key={d.id} href={`/condiciones/${d.slug}` as Route} name={d.name} image={d.image} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <FloatingButtons context={service.name.toLowerCase()} />
    </>
  );
}
