import Link from "next/link";
import { products, stateOf, type Product } from "@/lib/products";

export function StatePill({ product }: { product: Product }) {
  const state = stateOf(product);
  return (
    <span
      className="pill shrink-0"
      data-active={product.state === "live"}
      // Spotted is neutral; work in progress is teal; live is filled ink.
      data-tone={product.state !== "spotted" && product.state !== "live" ? "brand" : undefined}
      title={state.meaning}
    >
      {state.label}
    </span>
  );
}

export function ProductList() {
  return (
    <ul className="border-b border-border">
      {products.map((product) => (
        <li key={product.slug} className="border-t border-border">
          <Link
            href={`/products/${product.slug}`}
            className="group grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_7rem] md:items-baseline md:gap-8"
          >
            <span className="text-[length:var(--type-h3)] transition-colors duration-[var(--motion-fast)] group-hover:text-brand">
              {product.name} →
            </span>
            <span>
              <span className="block text-ink-soft">{product.tagline}</span>
              <span className="meta mt-2 block">
                {product.standards.map((s) => s.name).join(" · ")}
              </span>
            </span>
            <span className="md:justify-self-end">
              <StatePill product={product} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
