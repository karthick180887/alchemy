import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allVisibleCourses, coursesForTechnology, getCourse, getTechnology, getTopic } from "@/lib/catalog";
import { CourseCard, EnquiryCta, PageHero } from "@/components/blocks";
import { site } from "@/lib/site";
import { publicImage } from "@/lib/images";

export function generateStaticParams() {
  return allVisibleCourses().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const tech = getTechnology(course.technology);
  const related = coursesForTechnology(course.technology).filter((c) => c.id !== course.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    provider: { "@type": "Organization", name: site.name, sameAs: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        image={(course.image && publicImage(course.image)) || `/images/pages/tech-${course.technology}.jpg`}
        eyebrow={tech ? `${tech.name} training` : "Course"}
        title={course.title}
        intro={course.summary}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/courses", label: "Courses" },
          ...(tech ? [{ href: `/training/${tech.slug}`, label: tech.name }] : []),
          { label: "Course details" },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/enquire?interest=${course.technology}`} className="btn-primary">
            Request this program
          </Link>
          <a href="#curriculum" className="btn-ghost-light">
            View curriculum
          </a>
        </div>
      </PageHero>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_340px]">
        <div className="space-y-14">
          <section>
            <h2 className="font-display text-2xl font-semibold text-brand-900">About this course</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted">
              {course.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-brand-900">What your team will learn</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-3 rounded-xl bg-surface p-4 text-sm leading-relaxed">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                    ✓
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section id="curriculum" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-semibold text-brand-900">Curriculum</h2>
            <ol className="mt-5 divide-y divide-line rounded-2xl ring-1 ring-line">
              {course.modules.map((m, i) => (
                <li key={m.title}>
                  <details className="group p-5 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
                    <summary className="flex cursor-pointer items-center gap-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-sm font-semibold text-brand-700">
                        {i + 1}
                      </span>
                      <span className="flex-1 font-display font-semibold text-brand-900">{m.title}</span>
                      <span aria-hidden className="text-brand-500 transition group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <ul className="mt-4 ml-12 list-disc space-y-1.5 text-sm leading-relaxed text-muted marker:text-brand-300">
                      {m.topics.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl p-6 ring-1 ring-line">
            <dl className="space-y-4 text-sm">
              {tech && (
                <div>
                  <dt className="text-muted">Technology</dt>
                  <dd className="mt-0.5 font-semibold">
                    <Link href={`/training/${tech.slug}`} className="text-brand-700 hover:underline">
                      {tech.name}
                    </Link>
                  </dd>
                </div>
              )}
              {course.exam && (
                <div>
                  <dt className="text-muted">Certification exam</dt>
                  <dd className="mt-0.5 font-semibold">{course.exam}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted">Delivery</dt>
                <dd className="mt-0.5 font-semibold">{course.delivery.join(" · ")}</dd>
              </div>
              {course.audience && (
                <div>
                  <dt className="text-muted">Target roles</dt>
                  <dd className="mt-0.5 leading-relaxed">{course.audience}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted">Domains</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {course.topics.map((t) => {
                    const topic = getTopic(t);
                    return topic ? (
                      <Link key={t} href={`/topics/${t}`} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        {topic.name}
                      </Link>
                    ) : null;
                  })}
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl bg-brand-900 p-6 text-white">
            <p className="font-display text-lg font-semibold">Run this program for your team</p>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              Delivered as a private program, customized to your environment, roles and schedule.
            </p>
            <Link href={`/enquire?interest=${course.technology}`} className="btn-primary mt-5 w-full">
              Request a proposal
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-surface py-16">
          <div className="container-x">
            <h2 className="font-display text-2xl font-semibold text-brand-900">More {tech?.name} courses</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquiryCta defaultInterest={course.technology} />
    </>
  );
}
