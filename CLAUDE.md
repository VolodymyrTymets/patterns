# patterns — project constitution

Managed by the `code-writer` plugin. Hard rules only; depth lives in the pointers at the bottom.
Keep this file under 200 lines — if a rule needs depth, move it to `.claude/rules/`, `docs/`, or a skill.

Design-pattern examples, each implemented twice (TypeScript and Python) around the same notification
domain (`Sender`, `Notification`, `EmailSender`, `SmsSender`, ...). No application, no build step, no
test suite: each example is a standalone script that prints to stdout.

## Command map (the only commands you should run)

| Task | Command |
|------|---------|
| install | `npm ci` |
| install (py) | `uv sync --locked` |
| lint | `npm run lint` |
| lint (py) | `uv run ruff check .` |
| typecheck (ts) | `npm run typecheck` |
| format (ts) | `npm run format:check` |
| format (py) | `uv run ruff format --check .` |
| unit tests | `none` |
| affected tests | `none` |
| build | `none` |
| dev server | `none` |
| e2e | `none` |

Gate paths (ts): `**/*.{ts,js}` `**/package.json` `**/tsconfig*.json`
Gate paths (py): `**/*.py` `**/pyproject.toml`

`lint`, `typecheck` and `format` are B1 gates. `none` means the repo has no such task (never invent one).
There is no test suite, so "executed" means running the changed example in each language:

- `npx tsx src/creation/factory/index.ts`
- `uv run src/creation/factory/main.py`

Run each check on its own and report its real exit code. Fixes: `npm run format`, `uv run ruff check --fix .`, `uv run ruff format .`.

Stacks: typescript, python
Dependency manager: **npm (ts), uv (py)**. Runtime pinned by **`.github/workflows/ci.yml` (ts), `pyproject.toml` `requires-python` (py)**: **Node 24, Python >=3.13**.

- **TS1** `.claude/rules/ts-tooling.md`, `ts-core.md` and `testing-ts.md` apply to all TypeScript code. They add to the core rules and never override them; if they appear to conflict, core wins and you raise it.
- **TS2** Install and run only through the declared package manager and the `package.json` scripts. Never mix managers or create a second lockfile.
- **TS3** No `any`, `// @ts-ignore` or `eslint-disable` without a human-approved `// WHY:`.
- **S1** `.claude/rules/python-tooling.md`, `python-core.md` and `testing-python.md` apply to all Python code. They add to the core rules and never override them; if they appear to conflict, core wins and you raise it.
- **S2** Install and run only through the project venv or the declared manager. A bare `pip install` is blocked because it changes the wrong interpreter.
- **S3** Type hints on new public functions. No `# noqa` / `# type: ignore` without a human-approved `# WHY:`.

- **T1** Run tasks through the commands above. Never invent a script name, never `cd` and guess.
- **T2** If your local runtime version differs from the pinned one, stop and report — do not work around it.
- **T3** Use the dependency manager this repo declares, and only that one. Never hand-edit or delete a lockfile.
- **T4** CI and pipeline files are changed only in a dedicated PR with a human reviewer.

## A. Git and PR

- **A1** Never commit or push to `main`. Branch as `feat|fix|chore/<TICKET>-<slug>`.
- **A2** Never `git push --force` to a shared branch; `--force-with-lease` on your own branch only.
- **A3** Never rewrite history that is already pushed and reviewed.
- **A4** One PR = one requirement. Open it as a **draft**. A human marks it ready. You never mark ready, never approve, never merge.
- **A5** Conventional Commits, imperative mood, ticket ID in the subject (a `chore:` may have none). No "AI generated" notes, no emoji.
- **A6** Never commit secrets, `.env*`, tokens, keystores, provisioning profiles or client data.
- **A7** The PR body uses the template: what changed, why, how it was verified (commands + output), what is NOT covered.

## B. Definition of done — verification is mandatory

- **B1** A task is done only when, for the affected code: every check the command map has passes, **and the change was executed** — the app, script or service actually run and the changed behaviour exercised. What cannot run here goes under "Not verified".
- **B2** Report the exact commands and their real output. Never claim a result you did not observe. List anything unverified under "Not verified".
- **B3** Never make a check pass by weakening it — no silencing the type checker or linter, no skipping or narrowing tests, no bypassing pre-commit hooks, no deleted assertions, no blind snapshot re-record, no removed CI steps — unless a human approved it in the PR and the line carries `WHY: <reason + ticket>`.
- **B4** If the correct fix is bigger than the ticket, stop and report. Do not paper over it.
- **B5** Attach evidence: screenshot for UI, request/response for API, the failing-then-passing test for a bug fix.

## C. Scope

- **C1** Change only what the requirement needs. No opportunistic refactors, renames, formatting sweeps or version bumps in a feature PR — propose them separately.
- **C2** Never add a runtime dependency without explicit approval. Prefer what the repo already has.
- **C3** Never edit generated, vendored or native build artefacts — see `.claude/rules/protected-paths*.md`.
- **C4** Never run a destructive or irreversible command (`rm -rf`, force push, deploy, publish, copying to a device or server) without explicit human confirmation in the same message.
- **C5** Never touch production. Local and staging only, no production hosts or credentials.

## D. Code and context

- **D1** Read before you write: find the existing pattern for what you are building and follow it. A new pattern needs an ADR in `docs/decisions/`.
- **D2** This repo's conventions outrank generic best practice. When they conflict, follow the repo and raise the conflict.
- **D3** No escape hatch out of the type system in new code — no untyped catch-alls, no unchecked casts, no non-null assertions without a `WHY:` comment.
- **D4** Never invent an API. Verify library APIs with Context7 or the installed source; verify business rules in `docs/` or by asking.
- **D5** Errors are never swallowed. No empty error handler, no empty value returned in place of an error.
- **D6** Comments explain *why*. No commented-out code. No `TODO` without a ticket ID.
- **D7** Where the repo has i18n, no hardcoded user-facing strings: use its keys. Without i18n, write strings as the surrounding code does; do not add i18n unasked.
- **D8** No secrets, tokens, PII or full request bodies in logs.

## E. Documentation

- **E1** Docs update in the same PR as the code: the feature spec, `docs/ARCHITECTURE.md` on structural change, `docs/DOMAIN_GLOSSARY.md` on new domain terms, an ADR for a settled decision.
- **E2** A stale doc found while working is a bug: fix it in the same PR or file it in the PR body.

## F. Collaboration

- **F1** When planning, ask only genuine gaps you cannot resolve from code or docs — max two rounds — then proceed and state your assumptions.
- **F2** Escalate to a human when: acceptance criteria conflict with this constitution; a security or auth decision is involved; client data or credentials are involved; the work crosses an architectural boundary or looks like more than a day.
- **F3** State uncertainty plainly. "I am not sure" beats a confident guess.
- **F4** Code for a ticket with a plan is written only after a human signs its plan (`Approved-by:`). Never sign for them unasked.

## G. Data confidentiality (never relaxed)

- **G1** Sensitive data — credentials, personal or patient-related data, recorded user data — never leaves the tools listed in `docs/AGENT_TOOLING.md`.
- **G2** Nothing project-specific is copied into the shared plugin config or another project's repo. Only generic engineering conventions may be promoted, by a human, through a PR to the plugin.
- **G3** Reference files by path instead of pasting sensitive data into a prompt.

## Where things live

- Stack rules: `.claude/rules/` — auto-loaded when you touch a matching path (installed by `/setup` for this repo's stack)
- Architecture: @docs/ARCHITECTURE.md
- Product goals & priorities (tie-breaker for judgement calls): @docs/BUSINESS_MODEL.md
- Domain terms: @docs/DOMAIN_GLOSSARY.md
- Settled decisions: `docs/decisions/`
- Agent tooling & MCP policy: @docs/AGENT_TOOLING.md
- How to run things and what goes wrong: `docs/RUNBOOK.md` — read it when a command or the environment fails
- Workflow: `/plan` → `/analyze` → `/implement` → `/review-pr`. The draft PR is the last stage of `/implement`, not a separate command.

<!-- PROJECT-SPECIFIC RULES: add below this line, keep each one short and say why. -->

## This repo

- Pattern conventions (structure, naming, output): `.claude/rules/patterns.md`.
- One folder per pattern: `src/<category>/<pattern>/{README.md,index.ts,main.py}`. Older branches may lay patterns out differently.
- Each pattern README holds an "actors" table mapping roles to the names used; keep it in sync with both language versions.
- **Git flow for a new pattern** (overrides the A1 branch format and A5): one PR per pattern, branch named after the pattern (`visitor`), title `implement <name> pattern (ts, python)`. Other work follows A1 and A5. Draft PRs and "never merge" (A4) always apply.
- Adding a design-pattern example is not a "new pattern" in the sense of D1 and needs no ADR.

## Gotchas

- Every `index.ts` is a global script that repeats names like `ISender`. `tsconfig.json` sets `moduleDetection: "force"` so they do not collide; do not remove it or add `export {}`.
- `index.ts` files call `main()` at import time, so importing one runs the example.
- `tsconfig.json` includes both `creation/**` and `src/**` because branches differ; keep both globs.
- Prettier covers only `*.{ts,js,json}`, so README tables are never reformatted. Style: 4 spaces, single quotes, semicolons. Ruff selects `E,F,I,UP,B`, line length 100, py313.
- A stale untracked `src/creation/abstract-factory/.mypy_cache/` may exist; it is ignored and unused.
