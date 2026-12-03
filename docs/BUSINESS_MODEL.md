# Business model

> The tie-breaker when two technically valid options collide.

## What this product is
A personal learning repository: the owner implements design patterns in TypeScript and Python around one notification domain.

## Ranked goals
1. **Pattern clarity:** the roles are obvious, even if the code is less idiomatic or less robust.
2. **TypeScript/Python parity:** both versions mirror each other.
3. **Idiomatic code:** each language written as its community would.

## Non-negotiables
- Every example runs, in both languages, without errors.
- typecheck, lint and format checks stay clean for both stacks.
- Each README matches its code.

## Judgement examples
| Situation | Decide this way | Because |
|-----------|-----------------|---------|
| An idiom hides a pattern role | keep the explicit role | goal 1 over goal 3 |
| One language has a shortcut the other lacks | keep the versions mirrored; put the shortcut in a variant file | goal 2 over goal 3 |
