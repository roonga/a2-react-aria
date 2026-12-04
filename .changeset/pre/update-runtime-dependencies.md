---
"@a2ra/core": patch
---

Update runtime dependencies: `zod` to 4.6 and `@internationalized/date` to 3.12.4. Development tooling (TypeScript 7 for
declaration builds, Vitest 5, Biome 2.6, Storybook 11) is updated too; the published API and peer ranges are unchanged.
Declaration files are now emitted by TypeScript 7, which orders union members differently; the types are equivalent.
