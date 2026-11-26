# Maitask Docs Rules

Read root `AGENTS.md` first. Keep documentation scoped strictly to implemented behavior across `plane`, `plane-frontend`, `runtime`, and `packages`.

## Quality Gates

```bash
npm run typecheck
npm run build
```

When `node_modules` is absent locally, still verify internal page routes and `public/` asset links before commit.
