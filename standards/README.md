# Standards

Official, standardised processes compiled into specs anyone can read, check and reuse. How this works is
in [the open registry](../docs/2026-11-27-open-registry.md).

> This spec describes how to prepare, check and evidence work under the standard. It does not certify
> conformance. Certification belongs to accredited bodies.

| Standard | State | Specs |
|---|---|---|
| [SSVC](ssvc/) | tested | [deployer patch application priority](ssvc/deployer.spec.yml) |

CVE triage, which builds on SSVC, comes next.

Check everything with `pnpm standards:check`. It validates the schemas, checks every decision table is
complete, runs the conformance cases with a deterministic reference engine (no model involved) and fails
on quotations longer than 25 words.

## Layout

```
_schema/          standard.schema.json, spec.schema.json
<standard-id>/    standard.yml, <name>.spec.yml (one or more), evals/, CHANGELOG.md,
                  source/ (the publisher's data, unchanged, where its licence allows)
```

## Licence

The licence for content here is not published yet; it will be CC BY 4.0. Material derived from a source
standard keeps its publisher's terms, recorded in that standard's `standard.yml`. Check them before
reusing it.

Contributions are welcome by pull request.
