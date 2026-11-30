import type { Metadata } from "next";
import Link from "next/link";
import { ProductList } from "@/components/products/product-list";
import { STATES } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Agents that carry out official standards exactly as written: CVE triage, WCAG audits, subject access requests, ILPA reporting and ISO/IEC 27001 evidence.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="container-site pt-[var(--space-9)] pb-[var(--space-7)]">
        <p className="meta">Products</p>
        <h1 className="mt-6 text-[length:var(--type-h1)] leading-[1.15]">One standard, one product.</h1>
        <p className="mt-8 max-w-[var(--grid-prose-max)] text-[length:var(--type-lead)] text-ink-soft">
          Each product is an agent that carries out one official standard, or a small set that belong
          together. They are built one at a time and released when they pass the standard&apos;s own
          conformance cases. Until then, you can request early access to any of them.
        </p>
      </section>

      <section className="container-site pb-[var(--space-9)]">
        <ProductList />
      </section>

      <section className="border-t border-border bg-paper-pure py-[var(--space-8)]">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">States</p>
            <p className="mt-4 text-ink-soft">Every product moves through the same five states.</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATES.map((s) => (
              <div key={s.id}>
                <dt className="meta text-foreground">{s.label}</dt>
                <dd className="mt-1 text-[13px] text-ink-soft">{s.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-site py-[var(--space-8)]">
        <p className="max-w-[var(--grid-prose-max)] text-ink-soft">
          Don&apos;t see your standard, or need an agent for your own process?{" "}
          <Link href="/contact?interest=custom" className="prose-link">
            Tell us about it
          </Link>
          .
        </p>
      </section>
    </>
  );
}
