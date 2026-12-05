import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "./EnquiryForm";
import { getTechnology, visibleTechnologies, type Course } from "@/lib/catalog";
import { faqs } from "@/lib/site";
import { publicImage } from "@/lib/images";

export function interestOptions() {
  return visibleTechnologies().map((t) => ({ value: t.slug, label: `${t.name} training` }));
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-brand-200">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs?: { href?: string; label: string }[];
  /** Banner photo (subject on the right); text sits on the darker left side. */
  image?: string;
  children?: React.ReactNode;
}) {
  const src = image ? publicImage(image) : undefined;
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      {src && (
        <>
          <Image src={src} alt="" fill priority sizes="100vw" className="object-cover object-right" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/30" />
        </>
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_-10%,rgba(232,154,46,0.22),transparent_60%),radial-gradient(50rem_30rem_at_0%_120%,rgba(71,144,166,0.35),transparent_60%)]"
      />
      <div className="container-x relative py-16 sm:py-20">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-accent-300 uppercase">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function CourseCard({ course }: { course: Course }) {
  const tech = getTechnology(course.technology);
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/5 hover:ring-brand-200"
    >
      {tech && <span className="text-xs font-semibold tracking-wide text-brand-500 uppercase">{tech.name}</span>}
      <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-brand-900 group-hover:text-brand-600">
        {course.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{course.summary}</p>
      <span className="mt-5 text-sm font-semibold text-brand-600">View course →</span>
    </Link>
  );
}

export function EmptyCatalogNote({ name, slug }: { name: string; slug: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 p-8">
      <p className="font-display text-lg font-semibold text-brand-800">{name} programs are scheduled for your teams on request</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        We run {name} training as private programs for corporate teams. Tell us your team&apos;s roles and goals
        and we&apos;ll share the current course list, schedule and a tailored proposal.
      </p>
      <Link href={`/enquire?interest=${slug}`} className="btn-brand mt-5">
        Ask about {name} training
      </Link>
    </div>
  );
}

export function Faq({ items = faqs }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
      {items.map((f) => (
        <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer items-start justify-between gap-6 font-display text-lg font-semibold text-brand-900">
            {f.q}
            <span
              aria-hidden
              className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function EnquiryCta({
  title = "Plan your next training program",
  intro = "Tell us about your team and goals. We'll respond with course options, schedules and a tailored proposal.",
  defaultInterest,
}: {
  title?: string;
  intro?: string;
  defaultInterest?: string;
}) {
  return (
    <section id="enquire" className="bg-surface py-20">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div>
          <p className="eyebrow">Talk to us</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">{title}</h2>
          <p className="mt-4 leading-relaxed text-muted">{intro}</p>
          <ul className="mt-8 space-y-3 text-sm text-ink">
            {[
              "Customized to job roles, business goals and skill matrices",
              "Instructor-led, virtual and blended delivery",
              "Hands-on labs and certification preparation",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-brand-900/5 ring-1 ring-line sm:p-8">
          <EnquiryForm interests={interestOptions()} defaultInterest={defaultInterest} />
        </div>
      </div>
    </section>
  );
}
