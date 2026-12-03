# ADR-003 — npm with tsc, ESLint, Prettier; uv with ruff

- **Date:** 2026-12-03 (recorded retroactively, not re-litigated)
- **Status:** accepted
- **Deciders:** repository owner

## Context
Both languages need repeatable static checks.

## Decision
The checks run locally and in .github/workflows/ci.yml; tsx runs TypeScript directly.

## Consequences
- Positive: no build step.
- Accepted cost: two dependency managers.
