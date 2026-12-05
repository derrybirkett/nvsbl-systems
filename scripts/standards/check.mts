// Checks everything under standards/: schemas, cross-references, decision tables, conformance cases,
// states and quotation length. Exits non-zero on any failure. Run with `pnpm standards:check`.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { createRequire } from "node:module";
import { loadSpec, readYaml, run, type LoadedSpec, type Result } from "./engine.mts";

const require = createRequire(import.meta.url);
const Ajv2020 = require("ajv/dist/2020").default;

const ROOT = join(import.meta.dirname, "..", "..", "standards");
const MAX_QUOTE_WORDS = 25;
const STATES = ["spotted", "assessed", "codified", "tested", "live"];

const failures: string[] = [];
const fail = (where: string, msg: string) => failures.push(`${relative(process.cwd(), where)}: ${msg}`);

const ajv = new Ajv2020({ allErrors: true, validateFormats: false });
const schema = (name: string) => ajv.compile(JSON.parse(readFileSync(join(ROOT, "_schema", name), "utf8")));
const validateStandard = schema("standard.schema.json");
const validateSpec = schema("spec.schema.json");

function schemaCheck(validate: any, data: unknown, where: string) {
  if (!validate(data)) for (const e of validate.errors) fail(where, `${e.instancePath || "/"} ${e.message}`);
  return !validate.errors?.length;
}

/** Cross-references the schema can't express. */
function crossCheck({ spec, path, tables }: LoadedSpec) {
  const ids = new Map<string, string>();
  for (const [kind, list] of Object.entries({
    role: spec.roles, input: spec.inputs, output: spec.outputs, decision: spec.decisions,
    step: spec.steps, rule: spec.rules, ambiguity: spec.ambiguities,
  })) {
    for (const item of list as { id: string }[]) {
      const key = `${kind === "input" || kind === "output" ? "variable" : kind}:${item.id}`;
      if (ids.has(key)) fail(path, `duplicate ${kind} id "${item.id}"`);
      ids.set(key, kind);
    }
  }
  const variables = new Set([...spec.inputs, ...spec.outputs].map((v) => v.id));
  const roles = new Set(spec.roles.map((r) => r.id));

  for (const step of spec.steps) {
    if (!roles.has(step.role)) fail(path, `step ${step.id}: unknown role "${step.role}"`);
    for (const v of [...(step.uses ?? []), ...(step.produces ?? [])])
      if (!variables.has(v)) fail(path, `step ${step.id}: unknown variable "${v}"`);
  }
  if (spec.steps.at(-1)?.kind !== "sign-off") fail(path, "the last step must be a sign-off");

  const known = new Set(spec.inputs.map((v) => v.id));
  for (const d of spec.decisions) {
    for (const i of d.inputs) if (!known.has(i)) fail(path, `decision ${d.id}: input "${i}" isn't an input or an earlier output`);
    if (!spec.outputs.some((o) => o.id === d.output)) fail(path, `decision ${d.id}: output "${d.output}" isn't declared`);
    known.add(d.output);

    // The table must give exactly one valid answer for every combination of input values.
    const rows = tables.get(d.id)!;
    const valuesOf = (id: string) => [...spec.inputs, ...spec.outputs].find((v) => v.id === id)?.values.map((x) => x.key) ?? [];
    const combos = d.inputs.reduce<string[][]>((acc, i) => acc.flatMap((c) => valuesOf(i).map((v) => [...c, v])), [[]]);
    for (const combo of combos) {
      const matches = rows.filter((r) => d.inputs.every((i, n) => r[i] === combo[n]));
      if (matches.length !== 1) fail(path, `decision ${d.id}: ${matches.length} rows for ${combo.join("/")}`);
      else if (!valuesOf(d.output).includes(matches[0][d.output])) fail(path, `decision ${d.id}: bad output "${matches[0][d.output]}"`);
    }
    if (rows.length !== combos.length) fail(path, `decision ${d.id}: ${rows.length} rows, expected ${combos.length}`);
  }
}

type Case = { id: string; given: Record<string, string>; expect: { status?: string; values?: Record<string, string>; missing?: string[] } };
type Suite = { spec: string; pass_bar: number; cases: Case[] };

function matches(result: Result, expect: Case["expect"]) {
  if (expect.status && result.status !== expect.status) return false;
  if (expect.values) {
    if (result.status === "invalid-input") return false;
    for (const [k, v] of Object.entries(expect.values)) if (result.values[k] !== v) return false;
  }
  if (expect.missing) {
    if (result.status !== "insufficient-evidence") return false;
    if (JSON.stringify([...expect.missing].sort()) !== JSON.stringify(result.missing)) return false;
  }
  return true;
}

/** Runs every suite in evals/ and returns whether each spec met its pass bar. */
function runEvals(dir: string, specs: Map<string, LoadedSpec>) {
  const evalsDir = join(dir, "evals");
  const met = new Map<string, boolean>();
  if (!existsSync(evalsDir)) return met;
  for (const file of readdirSync(evalsDir).filter((f) => f.endsWith(".yml")).sort()) {
    const path = join(evalsDir, file);
    const suite = readYaml(path) as Suite;
    const loaded = specs.get(suite.spec);
    if (!loaded) { fail(path, `unknown spec "${suite.spec}"`); continue; }
    let passed = 0;
    for (const c of suite.cases) {
      let result: Result;
      try {
        result = run(loaded, c.given);
      } catch (e) {
        fail(path, `case ${c.id}: ${(e as Error).message}`);
        continue;
      }
      if (matches(result, c.expect)) passed++;
      else fail(path, `case ${c.id}: got ${JSON.stringify(result)}`);
    }
    const rate = passed / suite.cases.length;
    console.log(`  ${file}: ${passed}/${suite.cases.length} (pass bar ${suite.pass_bar * 100}%)`);
    met.set(suite.spec, (met.get(suite.spec) ?? true) && rate >= suite.pass_bar);
  }
  return met;
}

/** Fails on quotations longer than MAX_QUOTE_WORDS in our own files. Vendored source/ data is exempt. */
function quoteCheck(dir: string) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      if (entry !== "source") quoteCheck(path);
      continue;
    }
    if (!/\.(ya?ml|md)$/.test(entry)) continue;
    const text = readFileSync(path, "utf8");
    for (const m of text.matchAll(/"([^"\n]+)"|“([^”]+)”/g)) {
      const words = (m[1] ?? m[2]).trim().split(/\s+/).length;
      if (words > MAX_QUOTE_WORDS) fail(path, `quotation of ${words} words (max ${MAX_QUOTE_WORDS}): ${m[0].slice(0, 60)}…`);
    }
  }
}

for (const entry of readdirSync(ROOT).sort()) {
  const dir = join(ROOT, entry);
  if (entry.startsWith("_") || !statSync(dir).isDirectory()) continue;
  console.log(entry);

  const stdPath = join(dir, "standard.yml");
  const std = readYaml(stdPath) as { state: string; specs?: string[] };
  if (!schemaCheck(validateStandard, std, stdPath)) continue;

  const specs = new Map<string, LoadedSpec>();
  for (const file of std.specs ?? []) {
    const path = join(dir, file);
    if (!existsSync(path)) { fail(stdPath, `spec ${file} not found`); continue; }
    if (!schemaCheck(validateSpec, readYaml(path), path)) continue;
    const loaded = loadSpec(path);
    crossCheck(loaded);
    specs.set(file, loaded);
    console.log(`  ${file}: valid`);
  }

  const met = runEvals(dir, specs);
  const level = STATES.indexOf(std.state);
  if (level >= STATES.indexOf("tested"))
    for (const file of std.specs ?? [])
      if (met.get(file) !== true) fail(stdPath, `state is ${std.state}, but ${file} has no passing conformance cases`);

  quoteCheck(dir);
}

if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n` + failures.map((f) => `  ${f}`).join("\n"));
  process.exit(1);
}
console.log("\nAll standards pass.");
