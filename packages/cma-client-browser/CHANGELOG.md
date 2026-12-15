# @datocms/cma-client-browser

## 6.12.0

### Minor Changes

- 4907639: `uploads.updateFromLocalFile()`, `uploads.updateFromUrl()` and `uploads.updateFromFileOrBlob()` take the query parameters of `uploads.update()` as a third argument, so that `{ replace_strategy: 'keep_url' }` replaces the file of an asset and keeps its URL

## 6.10.2

### Patch Changes

- 26689ae: Rebuild the prebuilt bundle in `dist/browser`, which inlines its dependencies and had not been republished since 6.1.0. It now sends request bodies as compact JSON, and picks up the earlier `@datocms/rest-client-utils` fixes it was missing: the API token redacted from `ApiError` and `TimeoutError`, the request timeout timer cleared on failure, and jitter on retry waits. It also picks up everything `@datocms/cma-client` released since 6.1.0, including the resources its schema syncs added. The `import` and `require` entry points are unchanged: they already resolve the current `@datocms/rest-client-utils`.
- Updated dependencies [26689ae]
  - @datocms/rest-client-utils@6.10.2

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
  - @datocms/cma-client@6.1.0

## 6.0.0

### Patch Changes

- Updated dependencies [39025ca]
  - @datocms/cma-client@6.0.0
