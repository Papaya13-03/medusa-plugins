# Medusa plugins

Monorepo of Medusa v2 plugins. Each top-level folder is an independently
publishable npm package, kept as **TypeScript source** (built on publish via
`medusa plugin:build`).

| Folder | Package | Based on |
|---|---|---|
| [`loyalty-plugin/`](./loyalty-plugin) | `@zjedene-medusa/loyalty-plugin` | `@medusajs/loyalty-plugin` source @ Medusa `v2.16.0` |

## loyalty-plugin

Source pulled from the official Medusa monorepo (`medusajs/medusa` →
`packages/plugins/loyalty`) at the `v2.16.0` tag. Dependencies are left on the
upstream `@medusajs/*` scope; only the package **name** is changed to a scope we
own (`@zjedene-medusa/loyalty-plugin`) so it can be published.

**Change vs upstream:** the admin sidebar icons for **Gift Cards** and **Store
Credits** use the standard monochrome Medusa UI icons (`Gift`, `CreditCard`)
instead of the colored tile icons, so they match the other Extensions entries.
The two edits are in:
- `src/admin/routes/gift-cards/page.tsx`
- `src/admin/routes/store-credit-accounts/page.tsx`

### Build & publish

```bash
cd loyalty-plugin
npm install          # or pnpm/yarn
npm run build        # medusa plugin:build → .medusa/server
npm login            # as the @zjedene-medusa owner
npm publish --access public
```

`prepare` runs the build automatically on `npm publish`, so the published
tarball ships the freshly-built `.medusa/server`.
