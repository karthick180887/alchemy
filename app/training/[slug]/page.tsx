import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { coursesForTechnology, getTechnology, getTopic, visibleTechnologies } from "@/lib/catalog";
import { CourseCard, EmptyCatalogNote, EnquiryCta, PageHero } from "@/components/blocks";
import { deliveryModels } from "@/lib/site";

export function generateStaticParams() {
  return visibleTechnologies().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/training/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) return {};
  return {
    title: `${tech.name} Training & Certification`,
    description: `${tech.name} corporate training and certification courses. ${tech.blurb}`,
  };
}

export default async function TechnologyPage({ params }: PageProps<"/training/[slug]">) {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) notFound();
  const list = coursesForTechnology(tech.slug);
  const others = visibleTechnologies().filter((t) => t.slug !== tech.slug);

  return (
    <>
      <PageHero
        image={`/images/pages/tech-${tech.slug}.jpg`}
        eyebrow="Training & certification"
        title={`${tech.name} training for enterprise teams`}
        intro={tech.blurb}
        crumbs={[{ href: "/", label: "Home" }, { href: "/training", label: "Technologies" }, { label: tech.name }]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href={`/enquire?interest=${tech.slug}`} className="btn-primary">
            Enquire about {tech.name} training
          </Link>
          <div className="flex flex-wrap gap-2">
            {tech.topics.map((t) => {
              const topic = getTopic(t);
              return topic ? (
                <Link key={t} href={`/topics/${t}`} className="rounded-full px-3 py-1.5 text-xs ring-1 ring-white/25 hover:bg-white/10">
                  {topic.name}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </PageHero>

      <section className="py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-semibold text-brand-900">{tech.name} courses</h2>
          <div className="mt-8">
            {list.length ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {list.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            ) : (
              <EmptyCatalogNote name={tech.name} slug={tech.slug} />
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-semibold text-brand-900">How we deliver {tech.name} training</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryModels.map((d) => (
              <div key={d.title} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <p className="font-display font-semibold text-brand-900">{d.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Explore more": other technologies */}
      <section className="py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-semibold text-brand-900">Explore more technologies</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {others.map((t) => (
              <li key={t.slug}>
                <Link href={`/training/${t.slug}`} className="block rounded-xl px-4 py-3 text-center text-sm font-semibold text-brand-800 ring-1 ring-line hover:bg-brand-50 hover:ring-brand-200">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCta title={`Plan ${tech.name} training for your team`} defaultInterest={tech.slug} />
    </>
  );
}
