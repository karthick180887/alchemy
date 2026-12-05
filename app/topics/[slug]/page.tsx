import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { coursesForTopic, getTopic, technologiesForTopic, topics } from "@/lib/catalog";
import { CourseCard, EnquiryCta, PageHero } from "@/components/blocks";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return { title: `${topic.name} Training`, description: topic.blurb };
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();
  const list = coursesForTopic(topic.slug);
  const techs = technologiesForTopic(topic.slug);

  return (
    <>
      <PageHero
        image={`/images/pages/topic-${topic.slug}.jpg`}
        eyebrow="Training domain"
        title={`${topic.name} training`}
        intro={topic.blurb}
        crumbs={[{ href: "/", label: "Home" }, { href: "/courses", label: "Courses" }, { label: topic.name }]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {topics
            .filter((t) => t.slug !== topic.slug)
            .map((t) => (
              <Link key={t.slug} href={`/topics/${t.slug}`} className="rounded-full px-4 py-2 text-sm ring-1 ring-white/25 hover:bg-white/10">
                {t.name}
              </Link>
            ))}
        </div>
      </PageHero>

      {techs.length > 0 && (
        <section className="py-16">
          <div className="container-x">
            <h2 className="font-display text-2xl font-semibold text-brand-900">Technologies in {topic.name}</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {techs.map((t) => (
                <li key={t.slug}>
                  <Link href={`/training/${t.slug}`} className="block rounded-xl px-5 py-3 text-sm font-semibold text-brand-800 ring-1 ring-line hover:bg-brand-50 hover:ring-brand-200">
                    {t.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={techs.length ? "pb-16" : "py-16"}>
        <div className="container-x">
          <h2 className="font-display text-2xl font-semibold text-brand-900">{topic.name} courses</h2>
          {list.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {list.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 p-8">
              <p className="font-display text-lg font-semibold text-brand-800">{topic.name} programs are scheduled on request</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Tell us about your team and goals and we&apos;ll share course options and schedules.
              </p>
              <Link href="/enquire" className="btn-brand mt-5">
                Enquire now
              </Link>
            </div>
          )}
        </div>
      </section>

      <EnquiryCta title={`Plan ${topic.name} training for your team`} />
    </>
  );
}
