# Learnings

One line each: `- [area] rule — why (date)`.

## Active

- [repo] nvsbl-systems is public: pricing, strategy and agents belong in the private nvsbl-systems-agents — the split is "open standards, private agents" (2026-11-27)
- [git] Check a PR's base before calling it shipped: #4 and #5 merged into `release`, not `main`, so the redesign sat unreleased for three weeks. Production deploys from `main` (2026-12-21)
- [next] `pnpm build` rewrites `next-env.d.ts`; revert it before switching or rebasing branches, or the rebase stops and a chained push goes out from the old base (2026-12-21)
- [repo] Pushing parked WIP to this public repo publishes it: 1530fe2 put the held licence files online. Check the hold list before pushing (2026-12-21)

## Promoted

- [git] Auto mode blocks `gh pr merge` unless Derry says "merge" in that turn; ask for it in the checkpoint — two merges were refused this session (2026-11-27 → memory: merge-needs-explicit-ok)
- [git] `gh pr merge --delete-branch` from the main checkout left the worktree in place; check `git worktree list` and remove it by hand (2026-11-27 → memory: gh-merge-removes-worktree)
