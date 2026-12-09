import { CaseStudyCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { getClientProjects, getIllustrativeStudies } from "@/content/caseStudies";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Digital Transformation Case Studies",
  description:
    "National client projects in Pakistan, including Hygienic Waste Management and Bio Med, plus illustrative engagement profiles from UHM Tech.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const clientProjects = getClientProjects();
  const illustrative = getIllustrativeStudies();

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="National projects and delivery profiles"
        description="Hygienic Waste Management and Bio Med are named client projects in Pakistan. The other profiles show how we approach common delivery problems and are not claims about additional named clients."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Case Studies", href: "/case-studies" },
        ]}
      />
      <section className="container-xl py-16">
        <h2 className="text-2xl font-extrabold">National projects in Pakistan</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Live client work, with five-star reviews from the teams we delivered for.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {clientProjects.map((item) => (
            <CaseStudyCard key={item.slug} item={item} />
          ))}
        </div>
        <h2 className="mt-16 text-2xl font-extrabold">Illustrative profiles</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          These examples explain a typical engagement. They are not additional named client projects.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {illustrative.map((item) => (
            <CaseStudyCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <CTASection
        title="Have a similar challenge?"
        text="Describe the process. We will tell you whether automation, software, or customer operations is the right first move."
        primary={{ href: "/contact", label: "Discuss Your Project" }}
      />
    </>
  );
}
