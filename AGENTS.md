# Nerva OS

Clickable, frontend-only SaaS prototype (React 19 + TypeScript + Vite 8 + Tailwind v4). All data is mock data (see `src/data/mockData.ts`); there is no backend, database, or external API. See `README.md` for the product overview and module list.

## Cursor Cloud specific instructions

- This is a single frontend service. There are no backend services, databases, or secrets to configure.
- Standard commands live in `package.json` scripts: `npm run dev` (Vite dev server, port `5173`), `npm run build` (`tsc -b && vite build`), `npm run lint` (oxlint), `npm run preview`.
- The dev server binds to localhost only. Use `npm run dev -- --host` if you need to expose it on the network.
- `npm run lint` currently reports one non-blocking `react/only-export-components` warning in `src/context/AppContext.tsx`; exit code is still 0. Treat only new errors as failures.
- The product code historically lived on branch `cursor/nerva-os-prototype-0ab9` rather than `main` (which held only a placeholder README). If a checkout appears empty, the app code is on that branch.
