---
description: Conventions for the design-pattern examples under src/.
paths:
  - "src/**"
---

# Pattern example conventions

Derived from the existing examples and confirmed by the owner on 2026-12-03.

## Structure
1. **Self-contained scripts.** No imports between patterns or between files of one pattern. Each file redeclares what it needs (`ISender`, `Recipient`, ...); no shared domain module. Why: each example is read on its own.
2. **Standard library only.** No runtime dependency in `package.json` or `pyproject.toml`.
3. **TypeScript and Python mirror each other:** same class names, responsibilities, sample data and output.
4. **A native-language variant gets its own file** (`iterators.ts` / `iterators.py`, `decorators.ts` / `decorators.py`) and a section in the pattern README.

## Style
5. **Role comments:** name the pattern role above each class or group (`// Concrete Decorator`, `# Visitor Interface`).
6. **Interfaces:** TypeScript prefixes `I` (`ISender`). Python uses an unprefixed `Protocol` (`Sender`) that concrete classes subclass explicitly; `ABC` only when the base holds behaviour.
7. **`main()` is the client.** TypeScript: `const main = () => { ... }; main();`. Python: `def main()` called under `if __name__ == "__main__":`.
8. **`console.log` / `print` is the intended output.** This overrides "use a logger" in `ts-core.md` (rule 11) and `python-core.md` (rule 3).
