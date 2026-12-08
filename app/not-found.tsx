import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="card-surface featured-gradient mb-12 flex flex-col items-start gap-3 rounded-2xl p-6"
    >
      <p className="m-0 text-xs font-semibold uppercase tracking-wider text-accent">
        404
      </p>
      <h2 id="not-found-title" className="m-0 text-xl font-bold leading-tight">
        This page doesn&apos;t exist
      </h2>
      <p className="m-0 text-base leading-relaxed text-muted">
        The link may be old or mistyped. Everything I make is on the home page.
      </p>
      <Link
        href="/"
        className="focus-ring mt-2 inline-flex items-center gap-2 rounded-pill bg-brand-purple px-5 py-3 text-sm font-semibold text-white shadow-cta transition-[transform,box-shadow,background] duration-200 hover:bg-brand-purple-deep hover:shadow-cta-hover motion-safe:hover:-translate-y-0.5"
      >
        <ArrowLeft size={16} strokeWidth={2.25} aria-hidden />
        Back to all links
      </Link>
    </section>
  );
}
