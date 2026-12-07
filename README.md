# KianFront

Backend baseline: KianAPI af0740aa3b8f145e4982720a52c6cde3668cf89b (CI #319).

F01/F02 initial executable scaffold: pnpm workspace + Turborepo, three independently deployable Next apps, shared font/styles and copied starter API client. Admin uses responsive card navigation, search and theme toggle, no permanent sidebar. Portal is an original scaffold based on the section structure of public-site (master tree 4f6ab4345f623330b3aaf5033a9cb77f965eb237); exact source assets/styles and real content migration are pending F07. No authentication or real permission enforcement in this visual preview; do not expose as operational admin. No dummy business statistics. Learning is a placeholder.

Node 22, Corepack, pnpm 10.12.1:

```bash
corepack enable
pnpm install
pnpm dev
pnpm typecheck
pnpm build
```
Admin localhost:3000, portal :3001, learning :3002. Commit generated lockfile after initial install verification; CI presently resolves dependencies without a lockfile. Tailwind/shadcn, real session/BFF, locale switching and API integration are planned, not installed yet. Never store bearer tokens in browser localStorage or commit secrets.

F02: Tailwind 4 PostCSS in admin, shadcn CLI configuration scaffold (actual shadcn components not installed), shared custom primitives, deep-linked module routes, persistent local theme and pinned modules, profile/notification preview panels. Only non-sensitive UI preferences use localStorage. No real login/authorization yet. CI #2 passed before this change; current CI pending.

Design requirement: all administrative menu levels must be tile-based; see [KIAN design standards](docs/DESIGN-STANDARDS.md). F02 compatibility fix: shared packages declare their own compiler/type dependencies and run dedicated strict checks before app builds. CI #3 failed due to missing React declarations in the UI workspace; the corrective commit requires CI verification.
