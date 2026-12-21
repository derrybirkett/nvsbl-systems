# Source licences: CVE triage standards

**Date:** 2026-11-30
**Status:** Checked against the publishers' own pages on this date. A reading of published terms, not
legal advice.

Before a standard is codified, we record what its publisher allows. "Free to read" is not the same as
"free to redistribute", and the four standards behind CVE triage turn out to have four different sets of
terms.

## Summary

| Standard | Publisher | Terms | What we may put in this repo |
|---|---|---|---|
| SSVC | CERT/CC (Carnegie Mellon University) | **Documentation: CC BY-NC 4.0.** Decision models and data in `data/`: MIT (SEI). | Decision points and tables derived from the MIT-licensed data, with the notice kept. Clause citations and our own paraphrase. **Not** the documentation's prose or worked examples. |
| CVSS v4.0 | FIRST | Free to use and implement, with attribution that CVSS "is owned by FIRST and used by permission". The specification text has no open licence; the site reserves all rights. | Citations by section, metric names and vector strings. Not the specification text. |
| KEV catalogue | CISA | CC0 1.0. No use of the CISA logo or DHS seal and no implied endorsement. Linked third-party pages keep their own terms. | Anything from the catalogue, including sample entries for conformance cases. |
| EPSS | FIRST | Scores are free, with no registration. Attribution is requested. No licence is stated, and the API is for lookups, not bulk copies. | Field names and a handful of scores in conformance cases, attributed. Not bulk data; the agent fetches scores at run time. |

## What this changes

1. **SSVC conformance cases can't come from the docs' worked examples.** The plan said they would. The
   docs are non-commercial, and NVSBL.SYSTEMS is a company. Two routes, in order of preference:
   - Derive cases from the MIT-licensed decision tables in `data/`. Each row of a table is already an
     input-output pair, which is what a conformance case is.
   - Ask permission@sei.cmu.edu for permission to adapt the worked examples, and add them only once
     we have it in writing.
2. **CVSS is cite-only.** Specs reference CVSS sections and use metric names and vectors; they never
   reproduce the specification. Any output that shows a CVSS score also shows its vector, as FIRST
   requires.
3. **Attribution lines** for every spec that uses these sources:
   - SSVC: "Includes material from SSVC, © Carnegie Mellon University, used under the MIT (SEI) licence."
   - CVSS: "CVSS is owned by FIRST and used by permission."
   - EPSS: "EPSS scores from FIRST (first.org/epss)."
   - KEV: "Known Exploited Vulnerabilities catalogue from CISA." No logo, no suggestion of endorsement.
4. **`standard.yml` records this per standard** (see the `licence` block in
   [the open registry](2026-11-27-open-registry.md)), so the next standard gets the same check.

## Sources

- SSVC licence (root): https://github.com/CERTCC/SSVC/blob/main/LICENSE
- SSVC data licence: https://github.com/CERTCC/SSVC/blob/main/data/LICENSE
- SSVC current release, 2026.10.0: https://github.com/CERTCC/SSVC/releases/tag/2026.10.0
- CVSS v4.0 specification, terms in the opening section: https://www.first.org/cvss/v4.0/specification-document
- FIRST copyright notice: https://www.first.org/copyright
- EPSS FAQ: https://www.first.org/epss/faq
- EPSS data: https://www.first.org/epss/data
- KEV licence: https://www.cisa.gov/sites/default/files/licenses/kev/license.txt

## Still to check

- SSVC's `src/` directory (the Python module) wasn't covered. We don't plan to use it, but check before
  we do.
- FIRST's services terms (https://www.first.org/about/policies/terms) weren't read. Read them before the
  CVE triage agent calls the EPSS API in production.
