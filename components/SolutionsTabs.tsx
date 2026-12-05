"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Solution = { slug: string; title: string; body: string; image: string };

// Tabbed services switcher: tab list on top (scrollable on phones), detail panel below.
export function SolutionsTabs({ items }: { items: readonly Solution[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const idx = (next + items.length) % items.length;
    setActive(idx);
    document.getElementById(`solution-tab-${idx}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Our solutions" className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
        {items.map((s, i) => (
          <button
            key={s.slug}
            id={`solution-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="solution-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`flex min-w-40 shrink-0 flex-col items-start gap-3 rounded-2xl p-4 text-left transition sm:min-w-0 ${
              i === active
                ? "bg-brand-600 text-white shadow-lg shadow-brand-900/15"
                : "bg-white text-ink ring-1 ring-line hover:ring-brand-300"
            }`}
          >
            <span
              className={`flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold ${
                i === active ? "bg-accent-500 text-brand-950" : "bg-brand-50 text-brand-700"
              }`}
            >
              {i + 1}
            </span>
            <span className="font-display text-sm leading-snug font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      <div
        id="solution-panel"
        role="tabpanel"
        aria-labelledby={`solution-tab-${active}`}
        className="mt-8 grid gap-10 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10 lg:grid-cols-2 lg:items-center"
      >
        <div>
          <p className="eyebrow">Solution {active + 1} of {items.length}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold text-brand-900">{current.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{current.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/corporate-training#${current.slug}`} className="btn-brand">
              Learn more
            </Link>
            <Link href="/enquire" className="btn-outline">
              Talk to an expert
            </Link>
          </div>
        </div>
        <Image
          key={current.image + active}
          src={current.image}
          alt=""
          width={1200}
          height={1200}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </div>
  );
}
