import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ClientReviewCard, StarRating } from "@/components/Cards";
import { TechList } from "@/components/TechPills";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) return {};
  return createMetadata({
    title: item.title,
    description: item.summary,
    path: `/case-studies/${item.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Case Studies", href: "/case-studies" },
    { name: item.title, href: `/case-studies/${item.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero eyebrow={item.industry} title={item.title} description={item.summary} crumbs={crumbs} />
      <article className="container-xl grid gap-8 py-16 lg:grid-cols-3">
        <section className="card card-static p-6 lg:col-span-2">
          {item.logo ? (
            <div className="project-logo project-detail-logo">
              <img src={item.logo} alt={item.logoAlt ?? `${item.title} logo`} />
            </div>
          ) : null}
          <p className="text-sm font-semibold text-muted">
            {item.clientLabel}
            {item.location ? ` · ${item.location}` : ""}
          </p>
          {item.reviews?.length ? (
            <div className="mt-4">
              <StarRating rating={5} />
            </div>
          ) : null}
          {item.website ? (
            <a
              href={item.website}
              className="btn btn-secondary mt-5"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit website
            </a>
          ) : null}
          <h2 className="mt-6 text-xl font-extrabold">Challenge</h2>
          <p className="mt-3 leading-7 text-muted">{item.challenge}</p>
          <h2 className="mt-8 text-xl font-extrabold">Solution</h2>
          <p className="mt-3 leading-7 text-muted">{item.solution}</p>
          <h2 className="mt-8 text-xl font-extrabold">Results</h2>
          <p className="mt-3 leading-7 text-muted">{item.resultsNote}</p>
          {item.reviews?.length ? (
            <>
              <h2 className="mt-8 text-xl font-extrabold">Client reviews</h2>
              <div className="mt-4 grid gap-4">
                {item.reviews.map((review) => (
                  <ClientReviewCard key={review.quote} review={review} />
                ))}
              </div>
            </>
          ) : null}
        </section>
        <aside className="space-y-5">
          <div className="card card-static px-7 py-8">
            <h2 className="font-bold">Tech</h2>
            <TechList items={item.technologies} />
          </div>
          <div className="card card-static p-6">
            <h2 className="font-bold">{item.highlightsLabel ?? "Automation implemented"}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {item.automation.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
      <CTASection
        title={item.kind === "client" ? "Planning work like this?" : "Replace this profile with your story"}
        text={
          item.kind === "client"
            ? "Bring the operation. We will help with the website, the brand, or the system behind customer requests."
            : "When you have an approved engagement to publish, this page structure already supports screenshots, metrics, and a testimonial block."
        }
        primary={{ href: "/contact", label: item.kind === "client" ? "Discuss Your Project" : "Start a Project" }}
      />
    </>
  );
}
