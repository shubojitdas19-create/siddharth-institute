import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import { LEGAL_DOCUMENTS, type LegalDocument } from "@/data/legal";
import { MotionReveal } from "./MotionReveal";

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

function TableOfContents({ doc }: { doc: LegalDocument }) {
  return (
    <ol className="space-y-0.5 text-sm">
      {doc.sections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className={`flex items-baseline gap-2.5 px-2 py-1.5 text-slate-600 transition-colors hover:bg-surface-mist hover:text-primary ${focusRing}`}
          >
            <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-gold-deep">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({ doc }: { doc: LegalDocument }) {
  const relatedDocs = LEGAL_DOCUMENTS.filter((d) => d.slug !== doc.slug);

  return (
    <>
      <section className="border-b border-slate-200 bg-surface-subtle">
        <div className="site-container section-padding-hero">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className={`hover:text-primary ${focusRing}`}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-slate-700">
                {doc.title}
              </li>
            </ol>
          </nav>
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {doc.eyebrow}
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-pretty text-slate-600">
            {doc.intro}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
            <CalendarDays className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            Last updated {doc.updated}
          </p>
        </div>
      </section>

      <div className="site-container section-padding-compact">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <details className="group rounded-xl border border-slate-200 bg-white lg:hidden">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                On this page
                <ChevronDown
                  className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-slate-200 p-2">
                <TableOfContents doc={doc} />
              </div>
            </details>

            <nav
              aria-label="On this page"
              className="sticky top-24 hidden rounded-xl border border-slate-200 bg-white p-3 lg:block"
            >
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                On this page
              </p>
              <TableOfContents doc={doc} />
            </nav>
          </aside>

          <article className="lg:col-span-9">
            <div className="divide-y divide-slate-200">
              {doc.sections.map((section, index) => (
                <MotionReveal key={section.id} className="py-6 first:pt-0 last:pb-0">
                  <section
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-24"
                  >
                    <h2
                      id={`${section.id}-title`}
                      className="flex items-baseline gap-3 font-heading text-xl font-bold text-slate-900 sm:text-2xl"
                    >
                      <span className="font-mono text-sm font-semibold tabular-nums text-gold-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-balance">{section.title}</span>
                    </h2>
                    <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600 sm:pl-9">
                      {section.body.map((block, blockIndex) =>
                        Array.isArray(block) ? (
                          <ul key={blockIndex} className="space-y-2">
                            {block.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p key={blockIndex} className="text-pretty">
                            {block}
                          </p>
                        ),
                      )}
                    </div>
                  </section>
                </MotionReveal>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-surface-subtle p-5 sm:p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900">
                Questions about this page?
              </h2>
              <ul className="mt-3 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <li>
                  <a
                    href={`tel:${INSTITUTE.contact.phoneRaw}`}
                    className={`inline-flex items-center gap-2.5 font-semibold text-slate-900 hover:text-primary ${focusRing}`}
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="tabular-nums">{INSTITUTE.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${INSTITUTE.contact.email}`}
                    className={`inline-flex items-center gap-2.5 break-all hover:text-primary ${focusRing}`}
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{INSTITUTE.contact.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{INSTITUTE.contact.fullAddress}</span>
                </li>
              </ul>
            </div>

            <nav aria-label="Related policies" className="mt-6 grid gap-3 sm:grid-cols-2">
              {relatedDocs.map((related) => (
                <Link
                  key={related.slug}
                  href={related.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {related.navLabel}
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>
          </article>
        </div>
      </div>
    </>
  );
}
