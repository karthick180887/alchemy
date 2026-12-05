import type { Metadata } from "next";
import { site } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, interestOptions } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Alchemy Learnsoft about corporate training, certification help or course details.",
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
  return (
    <>
      <PageHero
        image="/images/pages/page-contact.jpg"
        eyebrow="Contact us"
        title="Get in touch"
        intro="Whether you're looking for corporate training, certification help, or course details — we are here to assist."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="rounded-2xl p-6 ring-1 ring-line">
            <h2 className="font-display text-lg font-semibold text-brand-900">Our location</h2>
            <address className="mt-3 text-sm leading-relaxed text-muted not-italic">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
              Open in Google Maps ↗
            </a>
          </div>
          {(site.phone || site.email) && (
            <div className="rounded-2xl p-6 ring-1 ring-line">
              <h2 className="font-display text-lg font-semibold text-brand-900">Call or email</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-brand-700 hover:underline">
                      {site.phone}
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="text-brand-700 hover:underline">
                      {site.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
          <div className="rounded-2xl bg-brand-50 p-6">
            <h2 className="font-display text-lg font-semibold text-brand-900">Where we deliver</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{site.regions.join(" · ")}</p>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-brand-900/5 ring-1 ring-line sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-brand-900">Drop us a message</h2>
          <p className="mt-2 mb-6 text-sm text-muted">
            Have a question or need more information about our courses? We&apos;ll get back to you shortly.
          </p>
          <EnquiryForm interests={interestOptions()} />
        </div>
      </div>
    </>
  );
}
