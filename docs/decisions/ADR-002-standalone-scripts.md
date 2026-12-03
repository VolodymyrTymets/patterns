# ADR-002 — Keep each example a standalone script

- **Date:** 2026-12-03 (recorded retroactively, not re-litigated)
- **Status:** accepted
- **Deciders:** repository owner

## Context
Examples are read one at a time.

## Decision
No shared domain module and no imports between files; tsconfig.json sets moduleDetection force.

## Consequences
- Positive: each example is complete on its own.
- Accepted cost: interfaces such as ISender are repeated.
