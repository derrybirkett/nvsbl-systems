import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { STATES } from "@/lib/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How we choose a standard, compile it into a spec, test the agent against it and keep it current. A person signs; we never certify.",
};

const factors = [
  { factor: "Formality", question: "Is there a precise spec, template or decision tree, or only principles?" },
  { factor: "Testability", question: "Can a run be judged right or wrong against the standard's own examples?" },
  { factor: "Licence", question: "Is the text free to use, or sold by its publisher?" },
  { factor: "Frequency × pain", question: "How often is it run, and how many hours does each run take?" },
  { factor: "Liability", question: "What happens when an agent following it is wrong?" },
  { factor: "Volatility", question: "How often does the standard change?" },
];

const rules = [
  {
    title: "Cite, don't copy.",
    body: "Every step, input, decision and rule in a spec points to the clause it comes from. We paraphrase the minimum.",
  },
  {
    title: "Flag ambiguity.",
    body: "Where a standard is unclear, the spec says so and names the clause. It doesn't guess, and neither does the agent.",
  },
  {
    title: "A person signs.",
    body: "Every spec ends with a sign-off by an accountable person. Agents prepare, check and evidence. They never certify.",
  },
  {
    title: "Versions are first-class.",
    body: "A new version of a standard means a new version of the spec and a changelog entry, never a silent edit.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="container-site pt-[var(--space-9)] pb-[var(--space-8)]">
        <p className="meta">Approach</p>
        <h1 className="mt-6 max-w-[20ch] text-[length:var(--type-h1)] leading-[1.15]">
          The standard is the <em className="italic text-brand">spec.</em>
        </h1>
        <p className="mt-8 max-w-[var(--grid-prose-max)] text-[length:var(--type-lead)] text-ink-soft">
          We don&apos;t design processes. A standards body, a regulator or an industry association already
          did, and wrote it down. Our job is to follow it exactly, show where each step comes from, and
          prove the agent does what the standard says.
        </p>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">01 · Choose</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">Not every standard can become an agent.</h2>
            <p className="mt-4 text-ink-soft">
              We score each candidate from 1 to 5 on six factors. Formality, testability and licence decide
              whether it can be done at all.
            </p>
          </div>
          <table className="w-full self-start text-left">
            <tbody>
              {factors.map((f) => (
                <tr key={f.factor} className="border-t border-border last:border-b">
                  <th scope="row" className="meta w-40 py-4 pr-6 align-top font-normal text-foreground">
                    {f.factor}
                  </th>
                  <td className="py-4 text-ink-soft">{f.question}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">02 · Compile</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">Every step cites its clause.</h2>
            <p className="mt-4 text-ink-soft">
              We compile the standard into a machine-readable spec: its steps, roles, inputs, outputs,
              decision points and rules. Four rules apply to every spec.
            </p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {rules.map((r) => (
              <li key={r.title} className="border-t border-border py-6">
                <h3 className="text-[length:var(--type-h3)]">{r.title}</h3>
                <p className="mt-3 text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">03 · Test</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">Conformance is measured, not claimed.</h2>
          </div>
          <div className="max-w-[var(--grid-prose-max)] space-y-4 text-ink-soft">
            <p>
              Every agent ships with conformance cases drawn from the standard&apos;s own worked examples,
              plus the edge cases where inputs are missing or contradict each other. Each set has a pass
              bar. If an agent can&apos;t be tested against the standard, we don&apos;t ship it.
            </p>
            <p>
              For open standards we publish the specs and conformance cases, so anyone can check our work.{" "}
              <a
                href="https://github.com/derrybirkett/nvsbl-systems"
                target="_blank"
                rel="noopener noreferrer"
                className="prose-link"
              >
                They&apos;ll live on GitHub ↗
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">04 · Run</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">Invisible by default.</h2>
          </div>
          <div className="max-w-[var(--grid-prose-max)] space-y-4 text-ink-soft">
            <p>
              No dashboards. Agents run where the work already happens: GitHub, email, an API, an MCP
              server, a shared drive. Each run leaves an evidence trail that shows which clause drove which
              decision.
            </p>
            <p>
              An accountable person on your side approves the result. Certification belongs to accredited
              bodies, and we never claim it.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="meta">05 · Keep current</p>
            <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">Standards change. So do the agents.</h2>
          </div>
          <div className="max-w-[var(--grid-prose-max)] space-y-4 text-ink-soft">
            <p>
              We watch each standard for new versions. A new version gets a new spec, new conformance cases
              and a changelog that says what changed for you.
            </p>
            <p>
              We respect licences. Open standards come first. Where a standard is sold by its publisher, as
              ISO and IEC standards are, we never redistribute it: you supply your own licensed copy.
            </p>
          </div>
        </div>
      </section>

      <section id="states" className="scroll-mt-[var(--nav-height)] border-t border-border bg-paper-pure py-[var(--space-9)]">
        <div className="container-site">
          <p className="meta">States</p>
          <h2 className="mt-4 text-[length:var(--type-h2)] leading-[1.15]">From spotted to live.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {STATES.map((s, i) => (
              <li key={s.id} className="border-t border-border pt-4">
                <p className="meta">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[length:var(--type-h3)]">{s.label}</h3>
                <p className="mt-2 text-[13px] text-ink-soft">{s.meaning}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-[var(--space-9)]">
        <div className="container-site flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[length:var(--type-h2)] leading-[1.15]">See what we&apos;re building.</h2>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/products">Products →</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
