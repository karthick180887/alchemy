import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, stats } from "@/lib/site";
import { visibleTechnologies } from "@/lib/catalog";
import { EnquiryCta, PageHero, SectionHeading } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Alchemy Learnsoft is a complete corporate training, consulting and solutions company serving clients across India, the US, the UAE, Singapore and Japan.",
};

// Content from the live About Us page.
const whatWeDo = [
  "Instructor-led training (onsite & virtual)",
  "On-demand learning resources",
  "Certification exam preparation",
  "Hands-on labs and simulations",
  "Consulting and learning subscriptions",
  "Content creation and infrastructure support",
];

const pillars = [
  {
    title: "Hands-on learning experience",
    body: "Our programs focus on practical, hands-on learning. Through interactive labs, learners develop the skills to design, deploy and manage real systems.",
  },
  {
    title: "Certified trainers",
    body: "A pool of certified trainers and subject matter experts with industry-relevant experience across cloud, data, AI, enterprise software and cybersecurity.",
  },
  {
    title: "Flexible learning options",
    body: "Instructor-led classes, virtual classrooms and self-paced online courses to fit every team's preferences and schedules.",
  },
  {
    title: "Continuous support",
    body: "From pre-training consultation to post-training support, we are with you every step of the way to ensure learning success and adoption.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/pages/page-about.jpg"
        eyebrow="About Alchemy Learnsoft"
        title="A complete corporate training, consulting & solutions company"
        intro="With a legacy of excellence spanning over two decades, Alchemy Learnsoft is a leading provider of corporate learning and development services."
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Who we are" title="Serving a global client base with localized expertise" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Established in 2000, Alchemy Learnsoft works with enterprise clients across India, the United States,
                the UAE, Singapore and Japan, with offices in Bangalore, Delhi, Chennai, Hyderabad, Mumbai and beyond.
              </p>
              <p>
                We offer a comprehensive range of training programs covering emerging technologies, industry best
                practices and professional development, with OEM-aligned training across{" "}
                {visibleTechnologies()
                  .map((t) => t.name)
                  .join(", ")}
                .
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-semibold text-brand-700">{s.value}</dd>
                  <dt className="mt-1 text-xs leading-snug text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <Image
            src="/images/consulting.png"
            alt="An Alchemy Learnsoft consultant reviewing a learning plan with a client"
            width={1200}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Why choose us" title="What sets our programs apart" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <p className="font-display text-lg font-semibold text-brand-900">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What we do" title="End-to-end learning services" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {whatWeDo.map((w) => (
                <li key={w} className="flex gap-3 rounded-xl bg-surface p-4 text-sm">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                    ✓
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            <div className="rounded-2xl bg-brand-900 p-8 text-white">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent-300 uppercase">Our vision</p>
              <p className="mt-3 font-display text-xl leading-snug">
                To be a globally recognized leader in corporate training, driving business growth and employee
                development through cutting-edge learning experiences.
              </p>
            </div>
            <div className="rounded-2xl bg-brand-50 p-8">
              <p className="eyebrow">Our mission</p>
              <p className="mt-3 font-display text-xl leading-snug text-brand-900">
                To bridge the skill gap for organizations by offering world-class training, empowering teams to stay
                ahead of industry trends and technological advancements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-900">Partner with us</h2>
            <p className="mt-2 max-w-xl text-muted">
              When you choose {site.name}, you choose a partner dedicated to your success.
            </p>
          </div>
          <Link href="/enquire" className="btn-brand">
            Request a proposal
          </Link>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
