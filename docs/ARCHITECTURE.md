# Architecture

> What the system **is** and where code belongs. Update in the same PR as any structural change (rule E1).

## Repo layout
| Path | What lives here |
|------|-----------------|
| `src/creation/` | abstract-factory, builder, factory, propotype (folder name as spelled), singleton |
| `src/structural/` | adapter, bridge, composite, decorator, facade, flyweight, proxy |
| `src/behavioral/` | chain-of-responsibility, command, iterator, mediator, memento, observer, state, strategy, template-method, visitor |
| `.github/workflows/` | `ci.yml` (checks), `agent-checks.yml` (PR body and bypass scan) |

Each pattern folder holds `README.md`, `index.ts` and `main.py`; `iterator` and `decorator` add a variant file per language.
Nothing is deployed. The single owner is the repository owner.

## Data, boundaries, environments
No database, API, external service or shared code. The only environment is a developer machine plus CI.
All data is hard-coded sample data inside each script.

## Key flows
1. **Run an example:** `npx tsx <path>/index.ts` or `uv run <path>/main.py`; output goes to stdout.
2. **CI:** on pull requests and pushes to `main`, one job per language runs the install and the static checks. CI does not run the examples.

## Known constraints and landmines
- TypeScript files share one global scope for type checking unless `moduleDetection: "force"` stays in `tsconfig.json`.
- A broken example passes CI if it type-checks and lints, so run it by hand.
