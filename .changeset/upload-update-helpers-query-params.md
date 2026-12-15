---
"@datocms/cma-client-node": minor
"@datocms/cma-client-browser": minor
---

`uploads.updateFromLocalFile()`, `uploads.updateFromUrl()` and `uploads.updateFromFileOrBlob()` take the query parameters of `uploads.update()` as a third argument, so that `{ replace_strategy: 'keep_url' }` replaces the file of an asset and keeps its URL
