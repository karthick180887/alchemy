import type { Metadata } from "next";
import Image from "next/image";
import { deliveryModels, industries, services } from "@/lib/site";
import { EnquiryCta, PageHero, SectionHeading } from "@/components/blocks";
import { withServiceImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Corporate Training & Learning Services",
  description:
    "Technical and cloud training, leadership development, talent transformation, learning strategy consulting, digital learning and global delivery.",
};

const process = [
  { title: "Assess", body: "We map job roles, skill matrices and business goals to find the gaps that matter." },
  { title: "Design", body: "We build a learning roadmap and customize content, labs and schedules to your environment." },
  { title: "Deliver", body: "Certified trainers deliver onsite, virtually or blended, with hands-on labs throughout." },
  { title: "Measure", body: "We track outcomes with data and analytics and refine programs continuously." },
];

export default function CorporateTrainingPage() {
  return (
    <>
      <PageHero
        image="/images/pages/page-corporate-training.jpg"
        eyebrow="Corporate training"
        title="Learning programs built around your roles and goals"
        intro="Every enterprise program is customized to job roles, business goals and skill matrices. We also design competency frameworks and learning roadmaps for workforce transformation."
        crumbs={[{ href: "/", label: "Home" }, { label: "Corporate training" }]}
      />

      <section className="py-20">
        <div className="container-x space-y-20">
          {withServiceImages(services).map((s, i) => (
            <div
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <p className="font-display text-sm font-semibold text-accent-600">0{i + 1}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900">{s.title}</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{s.body}</p>
              </div>
              <Image
                src={s.image}
                alt=""
                width={1200}
                height={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[16/10] w-full rounded-3xl object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-950 py-20 text-white">
        <div className="container-x">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-300 uppercase">How we work</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">From skill gap to measurable outcome</h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <span className="font-display text-3xl font-semibold text-accent-400">{i + 1}</span>
                <p className="mt-3 font-display text-lg font-semibold">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-200">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Delivery models" title="Delivered the way your teams learn best" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {deliveryModels.map((d) => (
                <div key={d.title} className="rounded-2xl p-5 ring-1 ring-line">
                  <p className="font-display font-semibold text-brand-900">{d.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Industries" title="Experience across sectors" />
            <ul className="mt-8 flex flex-wrap gap-2">
              {industries.map((i) => (
                <li key={i} className="rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-800">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EnquiryCta title="Request a custom training consultation" />
    </>
  );
}
