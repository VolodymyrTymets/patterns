# Runbook

## First run
Prerequisites: Node 24 with npm, uv, Python 3.13 or newer. No environment variables or services.

```bash
npm ci
uv sync --locked
npx tsx src/creation/factory/index.ts
uv run src/creation/factory/main.py
```

## Commands
The canonical list is the command map in `CLAUDE.md`.

## Common failures
| Symptom | Cause | Fix |
|---------|-------|-----|
| "Duplicate identifier" from tsc | `moduleDetection: "force"` removed | restore it in `tsconfig.json` |
| `uv sync --locked` fails | `uv.lock` out of date | report it; do not hand-edit the lockfile |

## Release
There is none. Work is merged to `main` through a pull request.
