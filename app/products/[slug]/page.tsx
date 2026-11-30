import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatePill } from "@/components/products/product-list";
import { getProduct, products, stateOf } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.tagline };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const state = stateOf(product);
  const live = product.state === "live";
  const hasPaidStandard = product.standards.some((s) => s.licence === "paid");

  return (
    <>
      <section className="container-site pt-[var(--space-9)] pb-[var(--space-8)]">
        <Link href="/products" className="meta hover:text-foreground">
          ← Products
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <h1 className="text-[length:var(--type-h1)] leading-[1.15]">{product.name}</h1>
          <StatePill product={product} />
        </div>
        <p className="mt-6 max-w-[var(--grid-prose-max)] text-[length:var(--type-lead)] text-ink-soft">
          {product.tagline}
        </p>
        <p className="mt-6 text-[13px] text-ink-soft">
          <span className="meta mr-3">Who it&apos;s for</span>
          {product.buyer}
        </p>
      </section>

      <section className="border-t border-border py-[var(--space-8)]">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-[length:var(--type-h2)] leading-[1.15]">The standard</h2>
          <div>
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="meta pb-3 font-normal">Standard</th>
                  <th className="meta pb-3 font-normal">Issued by</th>
                  <th className="meta pb-3 font-normal">Licence</th>
                </tr>
              </thead>
              <tbody>
                {product.standards.map((s) => (
                  <tr key={s.name} className="border-b border-border">
                    <td className="py-3 pr-4">{s.name}</td>
                    <td className="py-3 pr-4 text-ink-soft">{s.issuer}</td>
                    <td className="py-3 text-ink-soft">{s.licence === "open" ? "Open" : "Paid"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {hasPaidStandard && (
              <p className="mt-4 text-[13px] text-ink-soft">
                This standard is sold by its publisher. We never redistribute it: you supply your own
                licensed copy.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-8)]">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-[length:var(--type-h2)] leading-[1.15]">What the agent does</h2>
          <ol className="flex flex-col">
            {product.does.map((step, i) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] border-t border-border py-4 first:border-t-0 first:pt-0">
                <span className="meta pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-8)]">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-[length:var(--type-h2)] leading-[1.15]">Where it runs</h2>
          <dl className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="meta">Runs in</dt>
              <dd className="mt-2 text-ink-soft">{product.runsIn.join(", ")}. No new dashboard.</dd>
            </div>
            <div>
              <dt className="meta">Signed off by</dt>
              <dd className="mt-2 text-ink-soft">{product.signedBy}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-border bg-paper-pure py-[var(--space-9)]">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">Status · {state.label}</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">
              {live ? "Available now." : "Not available yet."}
            </h2>
          </div>
          <div>
            <p className="text-ink-soft">
              {live
                ? "Tell us how you run this process today and we'll get you set up."
                : `${state.meaning} Request early access and tell us how you run this process today. We'll let you know when it's ready, and your answers shape what we build first.`}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/contact?interest=${product.slug}`}>
                  {live ? "Get started →" : "Request early access →"}
                </Link>
              </Button>
              {product.href && (
                <Button asChild size="lg" variant="outline">
                  <a href={product.href} target="_blank" rel="noopener noreferrer">
                    Product site ↗
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
