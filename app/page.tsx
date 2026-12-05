import Image from "next/image";
import Link from "next/link";
import {
  awards,
  clientLogos,
  locations,
  partnerLogos,
  reasons,
  services,
  site,
  stats,
  testimonials,
} from "@/lib/site";
import { coursesForTechnology, topics, visibleTechnologies } from "@/lib/catalog";
import { Faq, SectionHeading, interestOptions } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SolutionsTabs } from "@/components/SolutionsTabs";
import { publicImage, withServiceImages } from "@/lib/images";

// Homepage section order: hero + lead form → solutions tabs → testimonial → partners →
// clients → catalog → live online & labs → why us → awards → locations → FAQ → CTA.
// Trust sections render only when lib/site.ts has real entries for them.

function TestimonialBand({ index }: { index: number }) {
  const t = testimonials[index];
  if (!t) return null;
  return (
    <section className="bg-brand-50 py-16">
      <figure className="container-x mx-auto max-w-4xl text-center">
        <blockquote className="font-display text-2xl leading-snug text-brand-900 sm:text-3xl">“{t.quote}”</blockquote>
        <figcaption className="mt-6 text-sm text-muted">
          <span className="font-semibold text-ink">{t.name}</span> · {t.role}, {t.company}
        </figcaption>
      </figure>
    </section>
  );
}

export default function Home() {
  const techs = visibleTechnologies();

  return (
    <>
      {/* 1. Hero with lead form */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Image src={publicImage("/images/pages/home-hero.jpg", "/images/hero.jpg")!} alt="" fill priority sizes="100vw" className="object-cover object-right opacity-35" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-900/40" />
        <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-300 uppercase">
              Corporate training · Consulting · Certification
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] font-semibold sm:text-6xl">
              Delivering learning excellence worldwide
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-100">{site.description}</p>
            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-accent-400">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-brand-200">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-black/30 sm:p-8">
            <p className="font-display text-2xl font-semibold text-brand-900">Plan your team&apos;s training</p>
            <p className="mt-1 mb-6 text-sm text-muted">Tell us what you need — we&apos;ll respond with options and a proposal.</p>
            <EnquiryForm interests={interestOptions()} compact />
          </div>
        </div>
      </section>

      {/* 2. Solutions tabs */}
      <section className="bg-surface py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Our solutions"
            title="Empowering skills. Enabling transformation."
            intro="From a single certification batch to an enterprise-wide reskilling program, we design, deliver and support learning end to end."
          />
          <div className="mt-12">
            <SolutionsTabs items={withServiceImages(services)} />
          </div>
        </div>
      </section>

      <TestimonialBand index={0} />

      {/* 3. Technology partners */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Technologies" title="Train with the global technology leaders" />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {partnerLogos.length
              ? partnerLogos.map((p) => (
                  <li key={p.name} className="flex h-24 items-center justify-center rounded-2xl bg-white p-4 ring-1 ring-line">
                    <Image src={p.logo} alt={p.name} width={120} height={48} className="max-h-12 w-auto object-contain" />
                  </li>
                ))
              : techs.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/training/${t.slug}`}
                      className="flex h-24 items-center justify-center rounded-2xl bg-white p-4 text-center font-display text-lg font-semibold text-brand-800 ring-1 ring-line transition hover:bg-brand-50 hover:ring-brand-200"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
          </ul>
        </div>
      </section>

      {/* 4. Clients */}
      {clientLogos.length > 0 && (
        <section className="border-y border-line bg-surface py-16">
          <div className="container-x">
            <h2 className="text-center font-display text-2xl font-semibold text-brand-900 sm:text-3xl">
              {stats[1].value} enterprises trust us to upskill their workforce
            </h2>
            <ul className="mt-10 grid grid-cols-3 items-center gap-8 sm:grid-cols-4 lg:grid-cols-6">
              {clientLogos.map((c) => (
                <li key={c.name} className="flex justify-center">
                  <Image src={c.logo} alt={c.name} width={120} height={48} className="max-h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <TestimonialBand index={1} />

      {/* 5. Catalog by technology */}
      <section className="bg-brand-950 py-20 text-white">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent-300 uppercase">Course catalog</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Training across the technologies your teams use</h2>
            </div>
            <Link href="/courses" className="btn-ghost-light">
              View all courses
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techs.map((t) => {
              const count = coursesForTechnology(t.slug).length;
              return (
                <Link
                  key={t.slug}
                  href={`/training/${t.slug}`}
                  className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-accent-400/50"
                >
                  <p className="font-display text-xl font-semibold">{t.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-200">{t.blurb}</p>
                  <p className="mt-4 text-xs font-semibold text-accent-300">
                    {count ? `${count} course${count > 1 ? "s" : ""} →` : "Programs on request →"}
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {topics.map((t) => (
              <Link key={t.slug} href={`/topics/${t.slug}`} className="rounded-full px-4 py-2 text-sm text-brand-100 ring-1 ring-white/15 hover:bg-white/10">
                {t.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Live online & labs */}
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Image
            src={publicImage("/images/pages/home-live-online.jpg", "/images/classroom.png")!}
            alt="A trainer delivering a live virtual instructor-led class"
            width={1200}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div>
            <SectionHeading
              eyebrow="Live online & virtual labs"
              title="Live virtual classrooms with hands-on labs"
              intro="Virtual instructor-led training (VILT) with the same certified trainers as our classrooms, backed by AI-proctored virtual labs, cloud-based environments and real-world simulations."
            />
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Instructor-led, virtual and blended delivery",
                "AI-proctored virtual labs and cloud environments",
                "Multilingual trainers across six regions",
                "Certification preparation with practice tests",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/enquire" className="btn-primary mt-8">
              Book a demo session
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="bg-surface py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Why Alchemy Learnsoft"
            title="Empowering growth through learning excellence"
            intro="We don't just deliver training — we create transformation, guided by innovation, quality, and measurable results."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <p className="font-display text-lg font-semibold text-brand-900">{r.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TestimonialBand index={2} />

      {/* 8. Awards */}
      {awards.length > 0 && (
        <section className="py-16">
          <div className="container-x">
            <SectionHeading center eyebrow="Recognition" title="Awards & recognition" />
            <ul className="mt-10 flex flex-wrap justify-center gap-4">
              {awards.map((a) => (
                <li key={a.title} className="rounded-2xl px-6 py-4 text-center ring-1 ring-line">
                  <p className="font-display font-semibold text-brand-900">{a.title}</p>
                  {a.detail && <p className="mt-1 text-xs text-muted">{a.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 9. Locations */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Global presence" title="Delivering across six regions" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((l) => (
              <li key={l.region} className="flex items-start gap-4 rounded-2xl p-6 ring-1 ring-line">
                <span aria-hidden className="text-3xl leading-none">
                  {l.flag}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-brand-900">{l.region}</p>
                  <p className="mt-1 text-sm text-muted">{l.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-surface py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Have any questions for us?"
            intro="Explore some of the most common questions our clients ask before getting started."
          />
          <Faq />
        </div>
      </section>

      {/* 11. CTA band */}
      <section className="bg-brand-600 py-14 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Ready to upskill your workforce?</h2>
            <p className="mt-2 text-brand-100">Request a custom training consultation — we&apos;ll propose a tailored plan.</p>
          </div>
          <Link href="/enquire" className="btn-primary">
            Request a proposal
          </Link>
        </div>
      </section>
    </>
  );
}
