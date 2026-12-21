# Inbox

Handovers between sessions. Newest first; only the top section is live.

## Handover — 2026-12-21

nvsbl.systems is live as one high-level page; the SSVC standard, schemas and checks are merged, and the product, approach and contact pages are held behind redirects.

- [ ] @decision When to show the product, approach and contact pages again: remove their redirects in `next.config.mjs`
- [ ] @decision `wip/prewipe-2026-10-18` on GitHub: look at it, then keep or delete. Also whether to keep `release` now that `main` has all of it
- [ ] @decision Ask GitHub support to purge commit 1530fe2? It still shows the held licence files to anyone who has its SHA
- [ ] @ready CVE triage step 5 and the guinea-pig run (this site, monospace.studio): pick a source for each dependency's advisories, CVSS vector, KEV status and EPSS score (see `docs/2026-11-27-pivot-plan.md`)
- [ ] @ready Add the `standards/cvss-4.0/` folder; `standards/_schema/` is done (#9)
- [ ] @ready `pnpm lint` fails: eslint isn't a dependency. Add it with a flat config
- [ ] @blocked Licence files (MIT, CC BY 4.0) wait for a legal entity; drafts are on the local branch `backup/ssvc-spec-wip`
