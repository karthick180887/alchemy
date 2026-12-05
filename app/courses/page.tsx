import type { Metadata } from "next";
import Link from "next/link";
import { coursesForTechnology, topics, visibleTechnologies } from "@/lib/catalog";
import { CourseCard, EmptyCatalogNote, EnquiryCta, PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Course Catalog",
  description: "Certification and corporate training courses across Microsoft, AWS, IBM, Red Hat, VMware, Oracle, Citrix and ITIL.",
};

export default function CoursesPage() {
  const techs = visibleTechnologies();
  return (
    <>
      <PageHero
        image="/images/pages/page-courses.jpg"
        eyebrow="Course catalog"
        title="Find the right program for your teams"
        intro="Browse by technology or domain. Every course runs as a private corporate program, customized to your roles and environment."
        crumbs={[{ href: "/", label: "Home" }, { label: "Courses" }]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => (
            <Link key={t.slug} href={`/topics/${t.slug}`} className="rounded-full px-4 py-2 text-sm ring-1 ring-white/25 hover:bg-white/10">
              {t.name}
            </Link>
          ))}
        </div>
      </PageHero>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Technologies</p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:block lg:space-y-1">
            {techs.map((t) => (
              <li key={t.slug}>
                <a href={`#${t.slug}`} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-700">
                  {t.name}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="space-y-16">
          {techs.map((t) => {
            const list = coursesForTechnology(t.slug);
            return (
              <section key={t.slug} id={t.slug} className="scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
                  <h2 className="font-display text-2xl font-semibold text-brand-900">{t.name}</h2>
                  <Link href={`/training/${t.slug}`} className="text-sm font-semibold text-brand-600 hover:underline">
                    Explore {t.name} training →
                  </Link>
                </div>
                <div className="mt-6">
                  {list.length ? (
                    <div className="grid gap-5 md:grid-cols-2">
                      {list.map((c) => (
                        <CourseCard key={c.id} course={c} />
                      ))}
                    </div>
                  ) : (
                    <EmptyCatalogNote name={t.name} slug={t.slug} />
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <EnquiryCta title="Can't find the course you need?" intro="We build custom programs around your stack and roles. Tell us what you need." />
    </>
  );
}
