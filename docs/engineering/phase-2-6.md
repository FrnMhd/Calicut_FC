# Phase 2.6 — editorial data boundary

Eight existing datasets are exposed through typed static adapters. Six unprotected consumers use the boundary; protected components retain direct imports. Existing build-time validation remains authoritative. Type assertions describe validated JSON; they are not runtime checks. No dependency, content, route, styling or baseline changes. Dedicated compiler checking remains a follow-up; Vite transpilation is not type checking.
