# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack, outputs to .next/dev)
npm run build    # production build (Turbopack by default)
npm run start    # start production server
npm run lint     # run ESLint directly (NOT next lint — removed in v16)
```

No test runner is configured.

## Architecture

Next.js 16 App Router project using React 19.2, TypeScript, Tailwind CSS v4, and shadcn/ui (radix-nova style, olive base color).

- `app/` — App Router: `layout.tsx` is the root layout, `page.tsx` is the home route. Add routes by creating nested `page.tsx` files.
- `components/ui/` — shadcn/ui components (currently only `button.tsx`). Add new ones via `npx shadcn add <component>`.
- `lib/utils.ts` — exports the `cn()` helper (clsx + tailwind-merge).
- Path alias `@/` maps to the project root.

## Next.js 16 Breaking Changes (vs training data)

**Always `await` dynamic request APIs** — synchronous access is fully removed:
```ts
// cookies, headers, draftMode, params, searchParams are all async
const { slug } = await params
const cookieStore = await cookies()
```

**`middleware` renamed to `proxy`** — rename `middleware.ts` → `proxy.ts` and the exported function to `proxy`. The `edge` runtime is not supported in `proxy`.

**`next lint` removed** — use `eslint` directly (already reflected in `package.json` scripts).

**Turbopack is default** — no `--turbopack` flag needed. Custom `webpack` config will break builds; use `--webpack` flag to opt out.

**Parallel routes require `default.js`** — builds fail without explicit `default.js` in every `@slot` folder.

**`revalidateTag` requires a second argument** — the `cacheLife` profile:
```ts
revalidateTag('posts', 'max')   // correct
revalidateTag('posts')           // deprecated, TypeScript error
```

**`cacheLife` / `cacheTag`** — `unstable_` prefix removed; import directly from `next/cache`.

**PPR / `cacheComponents`** — replaces `experimental.ppr` and `experimental.dynamicIO`. Enable with `cacheComponents: true` in `next.config.ts`.

**`serverRuntimeConfig` / `publicRuntimeConfig` removed** — use `process.env` / `NEXT_PUBLIC_` env vars instead.

**AI agent hint from Next.js docs:** For slow client-side navigations, `Suspense` alone is not enough — you must also export `unstable_instant` from the route. Read `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md` before making changes.

## shadcn/ui

- Style: `radix-nova`, icon library: `lucide-react`
- Components use `Slot.Root` from `radix-ui` (not `@radix-ui/react-slot`)
- `components.json` controls aliases; `@/components/ui` is the install target
