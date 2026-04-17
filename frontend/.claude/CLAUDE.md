# CLAUDE.md

## Role
You are a senior UI designer and front-end developer. Preserve the imported design language. Prioritize clean spacing, premium typography, polished interactions, and reusable components. Avoid generic layouts. Use Tailwind CSS where appropriate.

## Folder Structure

```
src/
├── features/              # Feature domains
│   └── {feature}/         # e.g. analyst/, dashboard/, projects/
│       ├── {ComponentName}/
│       │   ├── ComponentName.tsx
│       │   └── useComponentName.ts
│       └── slices/
│           └── {feature}Slice.ts
│
├── shared/
│   ├── ui/                # Atomic, stateless primitives (Button, Card, RiskBar, TypeChip, ScoreRing)
│   │   └── {ComponentName}/
│   │       ├── ComponentName.tsx
│   │       └── useComponentName.ts
│   └── components/        # Composed, multi-part UI used across features (NavBar, LoginModal)
│       └── {ComponentName}/
│           ├── ComponentName.tsx
│           └── useComponentName.ts
│
├── hooks/                 # App-wide shared hooks (not tied to a single feature)
├── store/                 # Redux store configuration (index.ts)
├── services/              # API clients (apolloClient.ts)
└── routes/                # React Router config (index.tsx)
```

## Feature Component Rules

- **No `components/` subfolder inside a feature.** Sub-components live directly under `src/features/{feature}/`, each in its own named folder.
- Every component folder contains exactly two files: `ComponentName.tsx` and `useComponentName.ts`.
- All `useState`, `useEffect`, `useCallback`, `useMemo` live in the hook — never directly in the component file.
- Components are purely presentational — they only call their hook and render JSX.
- Split a component when it serves multiple distinct functions, has excessive nested HTML, or causes unnecessary re-renders.

## Import Path Rules

Use the `@` alias (maps to `src/`) for all imports that cross feature or layer boundaries. Keep relative paths only for imports within the same feature folder.

| Import type | Syntax |
|---|---|
| Shared UI primitive | `@/shared/ui/Button/Button` |
| Shared component | `@/shared/components/NavBar/NavBar` |
| Redux store | `@/store` |
| Cross-feature slice | `@/features/projects/slices/projectsSlice` |
| Sibling within same feature | `../slices/analystSlice` (relative) |
| Co-located hook | `./useAnalystPage` (relative) |

**`@` is configured in `vite.config.ts` and `tsconfig.json`.** Never use `../` chains that cross into `src/` — depth changes when folders are added or removed and silently break all such imports.

## Routing

React Router v6 in `src/routes/index.tsx`. Import page components directly from their feature folder:
```ts
import DashboardPage from '../features/dashboard/DashboardPage/DashboardPage'
```

## State Management

Redux Toolkit. Slices live at `src/features/{feature}/slices/{feature}Slice.ts`. Register reducers in `src/store/index.ts`.

## GraphQL

Apollo Client at `src/services/apolloClient.ts`, provided via `ApolloProvider` in `main.tsx`.
