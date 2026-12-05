"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type NavData = {
  technologies: { slug: string; name: string; courses: { slug: string; title: string }[] }[];
  topics: { slug: string; name: string; blurb: string }[];
};

type MenuId = "courses" | "technologies" | null;

const simpleLinks = [
  { href: "/corporate-training", label: "Corporate Training" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
      fill="currentColor"
    >
      <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}

export function MainNav({ data }: { data: NavData }) {
  const [menu, setMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTech, setActiveTech] = useState(data.technologies[0]?.slug ?? "");
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on navigation (state adjusted during render when the path changes).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  // Close on Escape and on outside click.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const open = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(id);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 150);
  };

  const current = data.technologies.find((t) => t.slug === activeTech) ?? data.technologies[0];

  return (
    <div ref={navRef} className="flex items-center gap-2">
      {/* Desktop */}
      <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
        {(["courses", "technologies"] as const).map((id) => (
          <div key={id} onMouseEnter={() => open(id)} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-expanded={menu === id}
              aria-controls={`menu-${id}`}
              onClick={() => setMenu(menu === id ? null : id)}
              className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                menu === id ? "bg-brand-50 text-brand-700" : "text-ink hover:text-brand-600"
              }`}
            >
              {id === "courses" ? "Courses" : "Technologies"}
              <Chevron open={menu === id} />
            </button>
          </div>
        ))}
        {simpleLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-brand-600 ${
              pathname.startsWith(l.href) ? "text-brand-600" : "text-ink"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <Link href="/enquire" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
        Enquire now
      </Link>

      {/* Mobile toggle */}
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-brand-50 lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen((v) => !v)}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {/* Mega-menu panels */}
      {menu && (
        <div
          id={`menu-${menu}`}
          onMouseEnter={() => open(menu)}
          onMouseLeave={scheduleClose}
          className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-xl shadow-brand-950/5 lg:block"
        >
          <div className="container-x py-8">
            {menu === "courses" ? (
              <div className="grid grid-cols-[1fr_2fr] gap-10">
                <div>
                  <p className="eyebrow">Browse by technology</p>
                  <ul className="mt-4 space-y-1">
                    {data.technologies.map((t) => (
                      <li key={t.slug}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveTech(t.slug)}
                          onFocus={() => setActiveTech(t.slug)}
                          onClick={() => setActiveTech(t.slug)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                            current?.slug === t.slug
                              ? "bg-brand-50 font-semibold text-brand-700"
                              : "text-ink hover:bg-surface"
                          }`}
                        >
                          {t.name}
                          <span className="text-xs text-muted">{t.courses.length || ""}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Link href="/courses" className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline">
                    View full catalog →
                  </Link>
                </div>
                <div className="rounded-2xl bg-surface p-6">
                  {current && (
                    <>
                      <div className="flex items-baseline justify-between">
                        <p className="font-display text-lg font-semibold text-brand-800">{current.name} training</p>
                        <Link
                          href={`/training/${current.slug}`}
                          className="text-sm font-semibold text-brand-600 hover:underline"
                        >
                          Explore {current.name} →
                        </Link>
                      </div>
                      {current.courses.length ? (
                        <ul className="mt-4 grid gap-2">
                          {current.courses.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/courses/${c.slug}`}
                                className="block rounded-lg bg-white px-4 py-3 text-sm text-ink shadow-sm ring-1 ring-line transition hover:ring-brand-300"
                              >
                                {c.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 text-sm text-muted">
                          Programs are scheduled on request.{" "}
                          <Link href={`/enquire?interest=${current.slug}`} className="font-semibold text-brand-600 hover:underline">
                            Ask about {current.name} training
                          </Link>
                          .
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <p className="eyebrow">Training domains</p>
                <ul className="mt-4 grid grid-cols-4 gap-3">
                  {data.topics.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/topics/${t.slug}`}
                        className="block h-full rounded-xl p-4 ring-1 ring-line transition hover:bg-brand-50 hover:ring-brand-200"
                      >
                        <span className="font-display font-semibold text-brand-800">{t.name}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted">{t.blurb}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/training"
                      className="flex h-full items-center justify-center rounded-xl bg-brand-600 p-4 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                      All technologies →
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-x space-y-6 py-6">
            <details className="group" open>
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-display text-lg font-semibold">
                Courses by technology
                <span className="text-brand-500 group-open:rotate-180">▾</span>
              </summary>
              <ul className="mt-2 grid grid-cols-2 gap-2">
                {data.technologies.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/training/${t.slug}`} className="block rounded-lg bg-surface px-3 py-2.5 text-sm">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-display text-lg font-semibold">
                Training domains
                <span className="text-brand-500 group-open:rotate-180">▾</span>
              </summary>
              <ul className="mt-2 grid grid-cols-2 gap-2">
                {data.topics.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/topics/${t.slug}`} className="block rounded-lg bg-surface px-3 py-2.5 text-sm">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <ul className="space-y-1 border-t border-line pt-4">
              {[{ href: "/courses", label: "Full course catalog" }, ...simpleLinks].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-2.5 font-display text-lg font-semibold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/enquire" className="btn-primary w-full">
              Enquire now
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
