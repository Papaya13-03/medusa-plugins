# Medusa plugins

Monorepo of Medusa v2 plugins published under the `@zjedene-medusa` npm scope.
Each top-level folder is an independently publishable npm package.

| Folder | Package | Notes |
|---|---|---|
| [`loyalty-plugin/`](./loyalty-plugin) | `@zjedene-medusa/loyalty-plugin` | Gift cards + store credit. |

## Publishing a plugin

Each plugin folder contains the **built, publishable artifact** (`.medusa/server`,
referenced by `files` in its `package.json`). To release:

```bash
cd <plugin-folder>
npm login            # as the package owner
npm publish --access public
```

> The source-dependent lifecycle scripts (`prepare`/`build`) are intentionally
> removed from the plugin `package.json`: these folders hold the already-built
> output, so `npm publish` packs `.medusa/server` as-is instead of trying to
> rebuild from a `src/` that isn't here.

## loyalty-plugin 2.16.2

Changes the admin sidebar icons for **Gift Cards** and **Store Credits** to the
standard monochrome Medusa UI icons (`Gift`, `CreditCard`) so they match the
other Extensions entries, instead of the colored tile icons shipped in 2.16.1.
