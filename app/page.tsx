import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductList } from "@/components/products/product-list";

const steps = [
  {
    n: "01",
    title: "Compile",
    body: "We turn the standard into a precise spec. Every step cites the clause it comes from. Where the standard is unclear, the spec says so instead of guessing.",
  },
  {
    n: "02",
    title: "Test",
    body: "Each agent ships with conformance cases drawn from the standard's own examples. If an agent can't be tested against the standard, we don't ship it.",
  },
  {
    n: "03",
    title: "Run",
    body: "The agent prepares, checks and records its evidence where the work already happens: GitHub, email, an API, a shared drive. A person you trust signs it off.",
  },
];

// What an agent needs before it can run a process end to end, and where each comes from here.
const needs = [
  { ask: "A standard", answer: "The one an authority already published, compiled into a spec." },
  { ask: "Proof it meets the standard", answer: "Conformance cases from the standard's own examples." },
  { ask: "Someone accountable", answer: "An evidence trail for every step, and a named person who signs." },
];

export default function Home() {
  return (
    <>
      <section className="container-site pt-[var(--space-9)] pb-[var(--space-8)]">
        <p className="meta">Standards → specs → agents</p>
        <h1 className="mt-6 max-w-[18ch] text-[length:var(--type-h1)] leading-[1.15]">
          The rulebook exists. The work is still done <em className="italic text-brand">by hand.</em>
        </h1>
        <p className="mt-8 max-w-[var(--grid-prose-max)] text-[length:var(--type-lead)] text-ink-soft">
          Vulnerability triage, accessibility audits, subject access requests, fund reporting: each has an
          official, published way of being done. Teams still carry it out from PDFs, in every company that
          has to follow it. We build agents that do this work exactly as the standard says, and show the
          evidence for every step.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/products">See the products →</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Talk to us</Link>
          </Button>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site">
          <p className="meta">How it works</p>
          <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">
            We don&apos;t invent the process. An authority already did.
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-border pt-6">
                <p className="meta">{step.n}</p>
                <h3 className="mt-3 text-[length:var(--type-h3)]">{step.title}</h3>
                <p className="mt-3 text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-2">
          <div>
            <p className="meta">Where this fits</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">
              The last step to an agent is proof.
            </h2>
          </div>
          <div>
            <p className="text-ink-soft">
              Firms move AI from single tasks to whole processes in stages. The last step, letting an agent run
              a process end to end, needs three things: a standard to measure it against, tests that prove it
              meets that standard, and a person accountable for the result.
            </p>
            <ul className="mt-8 grid gap-4">
              {needs.map((need) => (
                <li key={need.ask} className="border-t border-border pt-4">
                  <p className="meta">{need.ask}</p>
                  <p className="mt-2">{need.answer}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-ink-soft">For regulated work the standard is already written. We start there.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-paper-pure py-[var(--space-9)]">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="meta">Products</p>
              <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">One standard, one product.</h2>
            </div>
            <Link href="/approach#states" className="meta hover:text-foreground">
              What the states mean →
            </Link>
          </div>
          <div className="mt-10">
            <ProductList />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-2">
          <div>
            <p className="meta">Custom agents</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">
              Your own processes, the same method.
            </h2>
          </div>
          <div>
            <p className="text-ink-soft">
              Not every process has a public standard. Many companies have their own: an SOP, a runbook, a
              checklist someone wrote years ago. We build custom agents from those with the same spec, the
              same tests and the same evidence trail. The same goes for standards we don&apos;t cover yet.
            </p>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/contact?interest=custom">Tell us about your process →</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site">
          <blockquote className="pull max-w-[28ch]">
            Prepare, check, evidence. A person signs. We never certify.
          </blockquote>
          <p className="mt-6 max-w-[var(--grid-prose-max)] text-ink-soft">
            Certification belongs to accredited bodies. Our agents do the work and leave an audit trail, and
            an accountable person approves the result.{" "}
            <Link href="/approach" className="prose-link">
              Read the approach
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
