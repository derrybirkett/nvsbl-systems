# SSVC changelog

## Deployer spec 0.1.0 (2026-11-30)

- First spec: deployer patch application priority, from SSVC 2026.10.0 (commit `bf3213b`).
- Decision points: Exploitation 1.1.0, System Exposure 1.0.1, Automatable 2.0.0, Safety Impact 2.0.1,
  Mission Impact 2.0.0, Human Impact 2.0.2. Outcome: Defer, Scheduled, Out-of-Cycle, Immediate 1.0.0.
- Tables: Human Impact 1.0.0 (16 rows) and Deployer Patch Application Priority 1.0.0 (72 rows), read
  from `source/`, not copied.
- Conformance: 88 cases generated from the table rows, 15 written by hand for the full chain, missing
  inputs, a supplied human impact and invalid values. All pass.
- Two ambiguities flagged: the priorities have no timeframes, and Safety Impact levels can overlap.
