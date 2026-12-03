# ADR-004 — No test suite

- **Date:** 2026-12-03 (recorded retroactively, not re-litigated)
- **Status:** accepted
- **Deciders:** repository owner

## Context
Examples only print to stdout and call main() on import.

## Decision
Verification is static checks plus running the example.

## Consequences
- Positive: no test scaffolding to maintain.
- Accepted cost: behaviour changes are caught only by reading the output.
