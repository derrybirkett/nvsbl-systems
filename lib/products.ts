// The product catalogue. Each product is built and sold separately, in its own repo; these entries
// are its marketing page. Add an entry and /products/<slug> appears via generateStaticParams().
//
// Keep claims honest: describe what the agent will do, never customers or results it doesn't have.
// Pricing and billing stay out of this public repo.

export type ProductState = "spotted" | "assessed" | "codified" | "tested" | "live";

export const STATES: { id: ProductState; label: string; meaning: string }[] = [
  { id: "spotted", label: "Spotted", meaning: "On our list. Not yet scored." },
  { id: "assessed", label: "Assessed", meaning: "Scored and chosen. The spec is next." },
  { id: "codified", label: "Codified", meaning: "The spec is written and every step cites its clause." },
  { id: "tested", label: "Tested", meaning: "The agent passes the standard's own conformance cases." },
  { id: "live", label: "Live", meaning: "Available to buy." },
];

export interface Standard {
  name: string;
  issuer: string;
  /** "open": free to use. "paid": we never redistribute it; you bring your licensed copy. */
  licence: "open" | "paid";
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  buyer: string;
  standards: Standard[];
  /** What the agent does, in order. Prepare, check, evidence. */
  does: string[];
  runsIn: string[];
  signedBy: string;
  state: ProductState;
  /** Where the product lives once it exists: its own site or repo. */
  href?: string;
}

export const products: Product[] = [
  {
    slug: "cve-triage",
    name: "CVE triage",
    tagline:
      "Every new vulnerability triaged the way CVSS, SSVC and the KEV catalogue say to, with the reasoning attached.",
    buyer: "Security and platform teams that own vulnerability management.",
    standards: [
      { name: "CVSS v4.0", issuer: "FIRST", licence: "open" },
      { name: "SSVC", issuer: "CERT/CC and CISA", licence: "open" },
      { name: "Known Exploited Vulnerabilities catalogue", issuer: "CISA", licence: "open" },
      { name: "EPSS", issuer: "FIRST", licence: "open" },
    ],
    does: [
      "Picks up each new CVE that affects your software and scores it under CVSS 4.0.",
      "Checks it against the KEV catalogue and its EPSS exploit probability.",
      "Walks the SSVC decision tree to a priority, citing the input behind every decision point.",
      "Opens an issue with the decision and its evidence, ready for an engineer to approve.",
    ],
    runsIn: ["GitHub", "your issue tracker", "API"],
    signedBy: "The engineer who owns the fix.",
    state: "assessed",
  },
  {
    slug: "wcag-audit",
    name: "WCAG 2.2 audit",
    tagline: "Accessibility audits against WCAG 2.2, criterion by criterion, on every change.",
    buyer: "Product and engineering teams that have to meet accessibility requirements.",
    standards: [{ name: "WCAG 2.2", issuer: "W3C", licence: "open" }],
    does: [
      "Checks each page against the success criteria that can be tested by machine.",
      "Lists the criteria that need a person, with exactly what to check.",
      "Writes findings up per success criterion, with the evidence for each.",
    ],
    runsIn: ["GitHub pull requests", "CI"],
    signedBy: "Your accessibility lead.",
    state: "spotted",
  },
  {
    slug: "subject-access-requests",
    name: "Subject access requests",
    tagline: "GDPR access requests answered completely and on time, with a record of how.",
    buyer: "Data protection officers and the privacy teams behind them.",
    standards: [
      { name: "GDPR Article 15, right of access", issuer: "European Union", licence: "open" },
      { name: "Guidelines 01/2022 on the right of access", issuer: "EDPB", licence: "open" },
    ],
    does: [
      "Logs the request and tracks the response deadline from the day it arrives.",
      "Flags the identity check for a person to make.",
      "Gathers the requester's data from the systems you connect.",
      "Drafts a response that covers everything Article 15 requires.",
    ],
    runsIn: ["Email", "Shared drive"],
    signedBy: "Your data protection officer.",
    state: "spotted",
  },
  {
    slug: "ilpa-reporting",
    name: "ILPA reporting",
    tagline: "Capital calls, distribution notices and quarterly reports in the ILPA templates LPs expect.",
    buyer: "Fund CFOs and fund administrators.",
    standards: [
      { name: "Reporting Template", issuer: "ILPA", licence: "open" },
      { name: "Capital Call and Distribution Notice templates", issuer: "ILPA", licence: "open" },
    ],
    does: [
      "Prepares notices and reports in ILPA format from your fund data.",
      "Checks that every figure reconciles across the documents.",
      "Lists anything the template asks for that your data doesn't supply.",
    ],
    runsIn: ["Email", "Shared drive", "API"],
    signedBy: "The fund's CFO or administrator.",
    state: "spotted",
  },
  {
    slug: "iso-27001-evidence",
    name: "ISO/IEC 27001 evidence",
    tagline: "The evidence you already have, mapped to Annex A before the auditor asks.",
    buyer: "Teams preparing for or maintaining ISO/IEC 27001 certification.",
    standards: [{ name: "ISO/IEC 27001:2022, Annex A", issuer: "ISO/IEC", licence: "paid" }],
    does: [
      "Maps your existing policies, tickets and logs to Annex A controls.",
      "Shows which controls have no evidence yet.",
      "Builds the evidence pack for your auditor.",
    ],
    runsIn: ["Shared drive", "GitHub", "your ticketing system"],
    signedBy: "Your ISMS owner. Certification stays with your accredited auditor.",
    state: "spotted",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function stateOf(product: Product) {
  return STATES.find((s) => s.id === product.state)!;
}

/** Options for the contact form's "What it's about" field. The server action accepts only these ids. */
export const INTERESTS: { id: string; label: string }[] = [
  ...products.map((p) => ({ id: p.slug, label: p.name })),
  { id: "custom", label: "A custom agent for our own process" },
  { id: "other", label: "Something else" },
];

export function interestLabel(id: string | undefined): string | undefined {
  return INTERESTS.find((i) => i.id === id)?.label;
}
