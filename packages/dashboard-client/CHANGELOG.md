# @datocms/dashboard-client

## 6.13.0

### Minor Changes

- 1c7f07a: Sync generated code with the latest DatoCMS API schema (ApiTypes, PerOwnerPricingBillingProfile, RawApiTypes, resources)

## 6.11.0

### Minor Changes

- e5a6999: Sync generated code with the latest DatoCMS API schema (ApiTypes, AuditLogEvent, RawApiTypes, Site, resources)

## 6.10.0

### Minor Changes

- 7c478ed: Sync generated code with the latest DatoCMS API schema (ApiTypes, RawApiTypes)

## 6.9.0

### Minor Changes

- a396d9e: Sync generated code with the latest DatoCMS API schema (ApiTypes, RawApiTypes)

## 6.6.0

### Minor Changes

- 628d8c5: Sync generated code with the latest DatoCMS API schema (ApiTypes, RawApiTypes)

## 6.4.0

### Minor Changes

- 0501505: Sync generated code with the latest DatoCMS API schema (ApiTypes, RawApiTypes)

## 6.3.0

### Minor Changes

- ea71bc3: Sync generated code with the latest DatoCMS API schema (ApiTypes, RawApiTypes)

## 6.1.0

### Minor Changes

- 5c69784: Build the ESM output for ES2018 instead of ES2015.

  At ES2015 TypeScript had to downlevel `async`/`await`, object rest and
  `for await…of` into its own `__awaiter` / `__rest` / `__asyncValues` helpers,
  which it emits guarded by a top-level `this` — meaningless in an ES module, and
  enough to make esbuild warn on every file that contains one. ES2018 has all
  three natively, so the helpers are gone and the emitted code is the code you
  wrote.

  The CommonJS output and the published types are unchanged. The one consequence
  is that `dist/esm` now expects an ES2018 runtime: Node 10 or later, and browsers
  with `Symbol.asyncIterator`. The bundle shipped in `@datocms/cma-client-browser`
  already targeted ES2018.

### Patch Changes

- Updated dependencies [5c69784]
  - @datocms/rest-client-utils@6.1.0
