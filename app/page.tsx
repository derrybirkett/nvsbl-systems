import { Button } from "@/components/ui/button";

// The whole public site for now: one high-level page, no product detail. The product, approach and
// contact pages still exist in the repo but redirect here (next.config.mjs) until we're ready to show them.

export default function Home() {
  return (
    <section className="container-site flex min-h-[calc(100svh-var(--nav-height)-12rem)] flex-col justify-center py-[var(--space-9)]">
      <h1 className="max-w-[16ch] text-[length:var(--type-h1)] leading-[1.15]">
        Good work, done <em className="italic text-brand">by the book.</em>
      </h1>
      <p className="mt-8 max-w-[var(--grid-prose-max)] text-[length:var(--type-lead)] text-ink-soft">
        We&apos;re building agents for work that has to be done exactly right. More soon.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button asChild size="lg">
          <a href="mailto:nvsbl@monospace.studio">Get in touch →</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href="https://cal.com/dbrktt/30min" target="_blank" rel="noopener noreferrer">
            Book a call ↗
          </a>
        </Button>
      </div>
    </section>
  );
}
