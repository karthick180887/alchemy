import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { topics, visibleTechnologies } from "@/lib/catalog";

export function Footer() {
  const techs = visibleTechnologies();
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src="/images/logo.png" alt="Alchemy — getting IT done" width={140} height={55} />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-200">{site.description}</p>
          <address className="mt-5 text-sm leading-relaxed text-brand-200 not-italic">
            {site.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          {(site.email || site.phone) && (
            <p className="mt-4 space-x-4 text-sm">
              {site.phone && (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {site.phone}
                </a>
              )}
              {site.email && (
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              )}
            </p>
          )}
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">Technologies</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {techs.map((t) => (
              <li key={t.slug}>
                <Link href={`/training/${t.slug}`} className="text-brand-200 hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">Domains</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {topics.map((t) => (
              <li key={t.slug}>
                <Link href={`/topics/${t.slug}`} className="text-brand-200 hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { href: "/about", label: "About us" },
              { href: "/corporate-training", label: "Corporate training" },
              { href: "/courses", label: "Course catalog" },
              { href: "/contact", label: "Contact" },
              { href: "/enquire", label: "Enquire now" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-brand-200 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="text-brand-200 hover:text-white">
                Facebook ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-brand-300 sm:flex-row sm:justify-between">
          <p>
            © {site.name}. All rights reserved.
          </p>
          <p>
            Product names and trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
