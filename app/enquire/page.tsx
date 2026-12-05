import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Faq, PageHero, interestOptions } from "@/components/blocks";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquire Now",
  description: "Request course details, schedules or a tailored corporate training proposal from Alchemy Learnsoft.",
};

export default function EnquirePage() {
  return (
    <>
      <PageHero
        image="/images/pages/page-enquire.jpg"
        eyebrow="Enquire now"
        title="Tell us what you need"
        intro="Share a few details about your organization and training needs. Our team will respond with program options, schedules and a tailored proposal."
        crumbs={[{ href: "/", label: "Home" }, { label: "Enquire" }]}
      />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-brand-900/5 ring-1 ring-line sm:p-8">
          <EnquiryForm interests={interestOptions()} />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-brand-900">Common questions</h2>
          <div className="mt-4">
            <Faq items={faqs.slice(1, 4)} />
          </div>
        </div>
      </div>
    </>
  );
}
