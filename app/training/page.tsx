import type { Metadata } from "next";
import Link from "next/link";
import { coursesForTechnology, visibleTechnologies } from "@/lib/catalog";
import { EnquiryCta, PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Technologies",
  description: "Corporate and certification training across Microsoft, AWS, IBM, Red Hat, VMware, Oracle, Citrix and ITIL.",
};

export default function TrainingIndex() {
  const techs = visibleTechnologies();
  return (
    <>
      <PageHero
        image="/images/pages/page-training.jpg"
        eyebrow="Technologies"
        title="Training across the platforms your business runs on"
        intro="OEM-aligned programs from certified trainers, delivered onsite, virtually or blended."
        crumbs={[{ href: "/", label: "Home" }, { label: "Technologies" }]}
      />
      <div className="container-x grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {techs.map((t) => {
          const count = coursesForTechnology(t.slug).length;
          return (
            <Link
              key={t.slug}
              href={`/training/${t.slug}`}
              className="group rounded-2xl p-7 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/5 hover:ring-brand-200"
            >
              <p className="font-display text-2xl font-semibold text-brand-900 group-hover:text-brand-600">{t.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.blurb}</p>
              <p className="mt-5 text-sm font-semibold text-brand-600">
                {count ? `${count} course${count > 1 ? "s" : ""} →` : "Programs on request →"}
              </p>
            </Link>
          );
        })}
      </div>
      <EnquiryCta />
    </>
  );
}
