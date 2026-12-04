# @a2ra/cli

## 1.0.0-preview.5

### Major Changes

- Align `@a2ra/cli` major version with `@a2ra/core`.
  
  `@a2ra/core` moved to `1.x` when the `withFormState`/`withAction` HOCs were removed.
  The CLI is the companion tool for core and should carry the same major so consumers
  can reason about compatibility with a single version number.
  
  No breaking changes to the CLI itself.

### Minor Changes

- Add registry schema export for backend validation.
  
  `@a2ra/core` now exports `buildRegistrySchema(registry)` and `toJsonSchema(registry)` to generate
  a JSON Schema covering every component type in a registry (including custom components). The
  `ComponentEntry` interface gains an optional `schema` field; all built-in entries in
  `defaultRegistry` are pre-populated with their Zod schemas.
  
  `@a2ra/cli` gains an `a2ra schema` command that fetches and prints the pre-built
  `registry/a2ui-schema.json` for the configured registry. Use `--out <file>` to write to disk.
  `pnpm build:registry` now also regenerates `registry/a2ui-schema.json` via a new
  `pnpm build:schema` script in `@a2ra/core`.

### Patch Changes

- 009d447: `a2ra diff` no longer reports an identical file as changed because its source contains a
  spaced hyphen.
  
  `diffLines` decided whether anything moved by scanning its own rendered output for the
  substrings `"- "` and `"+ "`. Those prefixes mark a removed or added line, but they also
  occur inside ordinary prose, so any component whose source carries a spaced hyphen (or a plus
  followed by a space in a comment or a string) diffed as drifted forever: the report listed every line as
  context, with no `-` and no `+` anywhere in it, and still ended with "Run `a2ra add <name>
  --overwrite` to update." A consumer checking vendoring fidelity got a red that no overwrite
  could clear.
  
  The walk now records that it emitted a removal or an addition, at the point it emits one,
  instead of trying to recover the fact from the text afterwards.
- Fix code-review findings across the renderer, registry, and CLI:
  
  - **Security:** `A2Renderer` now recursively sanitizes nested URL props, so blocked schemes
    (`javascript:`, `data:`, `vbscript:`) hidden inside structured data such as `Breadcrumb`
    `items[].href` can no longer bypass the filter.
  - **Security (CLI):** `a2ra add` rejects registry file paths that escape the components
    directory (path traversal / zip-slip) before writing.
  - **Components:** `Accordion`, `AccordionItem`, `Alert`, `Tag`, and `TagGroup` are now
    registered in `defaultRegistry` and the generated a2UI schema (23 → 28 node types), so they
    render out of the box.
  - **Accessibility:** the `Dialog` description is associated via `slot="description"` for correct
    `aria-describedby` wiring.
  - **Correctness:** `Button` warns when an action-mode press resolves to no action, and
    `extractA2ui` returns `a2uiJson: null` for well-formed but non-array JSON.
- Pin the default component registry to an immutable commit and add strict schema-backed registries for untrusted A2UI.

## 1.0.0-preview.4

### Patch Changes

- 2519b78: Pin the default component registry to an immutable commit and add strict schema-backed registries for untrusted A2UI.

## 1.0.0-preview.3

### Patch Changes

- 382ceb3: Fix code-review findings across the renderer, registry, and CLI:

  - **Security:** `A2Renderer` now recursively sanitizes nested URL props, so blocked schemes
    (`javascript:`, `data:`, `vbscript:`) hidden inside structured data such as `Breadcrumb`
    `items[].href` can no longer bypass the filter.
  - **Security (CLI):** `a2ra add` rejects registry file paths that escape the components
    directory (path traversal / zip-slip) before writing.
  - **Components:** `Accordion`, `AccordionItem`, `Alert`, `Tag`, and `TagGroup` are now
    registered in `defaultRegistry` and the generated a2UI schema (23 → 28 node types), so they
    render out of the box.
  - **Accessibility:** the `Dialog` description is associated via `slot="description"` for correct
    `aria-describedby` wiring.
  - **Correctness:** `Button` warns when an action-mode press resolves to no action, and
    `extractA2ui` returns `a2uiJson: null` for well-formed but non-array JSON.

## 1.0.0-preview.2

### Major Changes

- 634f3a3: Align `@a2ra/cli` major version with `@a2ra/core`.

  `@a2ra/core` moved to `1.x` when the `withFormState`/`withAction` HOCs were removed.
  The CLI is the companion tool for core and should carry the same major so consumers
  can reason about compatibility with a single version number.

  No breaking changes to the CLI itself.

## 0.1.0-preview.1

### Minor Changes

- e313ade: Add registry schema export for backend validation.

  `@a2ra/core` now exports `buildRegistrySchema(registry)` and `toJsonSchema(registry)` to generate
  a JSON Schema covering every component type in a registry (including custom components). The
  `ComponentEntry` interface gains an optional `schema` field; all built-in entries in
  `defaultRegistry` are pre-populated with their Zod schemas.

  `@a2ra/cli` gains an `a2ra schema` command that fetches and prints the pre-built
  `registry/a2ui-schema.json` for the configured registry. Use `--out <file>` to write to disk.
  `pnpm build:registry` now also regenerates `registry/a2ui-schema.json` via a new
  `pnpm build:schema` script in `@a2ra/core`.
