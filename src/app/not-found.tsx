import Link from "next/link";
import { ArrowLeft, BookOpen, Home } from "lucide-react";
import { INSTITUTE } from "@/data/institute";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-surface-subtle/60 py-16 sm:py-24">
      <div className="site-container">
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-editorial sm:p-10">
          <img
            src={INSTITUTE.logoPath}
            alt="Siddhartha Institute crest"
            className="mx-auto h-14 w-14 object-contain"
          />
          <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
            404 · Page Not Found
          </p>
          <h1 className="mt-2 font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
            We couldn&apos;t find that page
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            The link you followed may have moved or been updated. Explore our
            courses, study corner, or head back to the homepage.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              <Home className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/#courses"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-subtle"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore Batches</span>
            </Link>
          </div>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Need help? Contact Falakata Desk</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
