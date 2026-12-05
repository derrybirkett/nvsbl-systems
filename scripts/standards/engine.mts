// Reference engine for specs in standards/. Deterministic: no model, no network.
// It proves a spec and its conformance cases agree. It is not the product agent.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse } from "yaml";

export type Cite = { source: string; ref: string; note?: string };
export type Variable = { id: string; name: string; values: { key: string; name: string }[]; cites: Cite[] };
export type TableRef =
  | { file: string; format: "ssvc-decision-table"; columns: Record<string, string> }
  | { rows: Record<string, string>[] };
export type Decision = { id: string; name: string; inputs: string[]; output: string; table: TableRef; cites: Cite[] };
export type Step = { id: string; role: string; kind: string; uses?: string[]; produces?: string[]; cites: Cite[] };
export type Spec = {
  id: string;
  version: string;
  roles: { id: string }[];
  inputs: Variable[];
  outputs: Variable[];
  decisions: Decision[];
  steps: Step[];
  rules: { id: string }[];
  ambiguities: { id: string }[];
};

export type LoadedSpec = { spec: Spec; path: string; tables: Map<string, Record<string, string>[]> };

export type Result =
  | { status: "ok"; values: Record<string, string> }
  | { status: "insufficient-evidence"; values: Record<string, string>; missing: string[] }
  | { status: "invalid-input"; errors: string[] };

export function readYaml(path: string): unknown {
  return parse(readFileSync(path, "utf8"));
}

/** Loads a spec and resolves every decision table into rows keyed by the spec's variable ids. */
export function loadSpec(path: string): LoadedSpec {
  const spec = readYaml(path) as Spec;
  const tables = new Map<string, Record<string, string>[]>();
  for (const d of spec.decisions) {
    if ("rows" in d.table) {
      tables.set(d.id, d.table.rows);
      continue;
    }
    const { file, columns } = d.table;
    const source = JSON.parse(readFileSync(join(dirname(path), file), "utf8")) as {
      mapping: Record<string, string>[];
    };
    tables.set(
      d.id,
      source.mapping.map((row) => {
        const out: Record<string, string> = {};
        for (const [varId, column] of Object.entries(columns)) {
          if (!(column in row)) throw new Error(`${d.id}: column ${column} not in ${file}`);
          out[varId] = row[column];
        }
        return out;
      })
    );
  }
  return { spec, path, tables };
}

/** Runs a spec's decisions in order on the given values. */
export function run({ spec, tables }: LoadedSpec, given: Record<string, string>): Result {
  const vars = new Map([...spec.inputs, ...spec.outputs].map((v) => [v.id, v]));

  // Rule pinned-values: unknown variables and unknown keys are rejected, never matched loosely.
  const errors: string[] = [];
  for (const [id, value] of Object.entries(given)) {
    const v = vars.get(id);
    if (!v) errors.push(`unknown input "${id}"`);
    else if (!v.values.some((x) => x.key === value)) errors.push(`"${value}" is not a value of ${id}`);
  }
  if (errors.length) return { status: "invalid-input", errors };

  const values: Record<string, string> = { ...given };
  // For each unresolved output, the root inputs that were missing.
  const unresolved = new Map<string, string[]>();

  for (const d of spec.decisions) {
    // Rule supplied-human-impact (and its general form): a supplied output skips its decision.
    if (d.output in values) continue;

    const missing = d.inputs.flatMap((i) => (i in values ? [] : unresolved.get(i) ?? [i]));
    if (missing.length) {
      // Rule no-guessing: no answer, and say what is missing.
      unresolved.set(d.output, missing);
      continue;
    }
    const row = tables.get(d.id)!.find((r) => d.inputs.every((i) => r[i] === values[i]));
    if (!row) throw new Error(`${d.id}: no row for ${JSON.stringify(values)}`);
    values[d.output] = row[d.output];
  }

  const missing = [...new Set(spec.outputs.flatMap((o) => (o.id in values ? [] : unresolved.get(o.id) ?? [o.id])))];
  return missing.length
    ? { status: "insufficient-evidence", values, missing: missing.sort() }
    : { status: "ok", values };
}
