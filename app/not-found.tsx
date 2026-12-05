import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-brand-900">We couldn&apos;t find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">The page may have moved. Try the course catalog or get in touch.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/courses" className="btn-brand">
          Browse courses
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact us
        </Link>
      </div>
    </section>
  );
}
