# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Both `frontend/` and `backend/` are independent packages with their own `package.json`. Run all commands from the respective subdirectory.

### Frontend (`frontend/`)
```bash
yarn dev          # Start Vite dev server (port 5173)
yarn build        # tsc + vite build
yarn preview      # Preview production build
yarn test         # Run Vitest unit tests
yarn test:e2e     # Run Cypress E2E tests
```

### Backend (`backend/`)
```bash
yarn dev          # Start dev server with tsx watch (hot reload, port 4000)
yarn build        # Compile TypeScript to dist/
yarn start        # Run compiled dist/server.js
yarn test         # Run Jest tests
```

### Environment Variables
Frontend uses `.env` with `VITE_` prefix:
```
VITE_API_URL=http://localhost:4000/graphql
VITE_APP_ENV=development
```

Backend uses `.env`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
PORT=4000
NODE_ENV=development
```

## Architecture

### Overview
Full-stack monorepo. Frontend (React/Vite) talks to backend (Express/Apollo) exclusively via GraphQL at `http://localhost:4000/graphql`, plus a REST login endpoint at `POST /api/login`. Swagger/OpenAPI docs are available at `/api-docs`.




### Backend Structure
- **Entry point**: `src/server.ts` — creates Express app, mounts Apollo Server middleware, REST routes, and Swagger docs
- **GraphQL**: schemas in `src/graphql/schemas/`, resolvers in `src/graphql/resolvers/` — currently exposes `users` query and `createUser` mutation
- **REST**: controllers in `src/controllers/`, routes in `src/routes/` — currently only auth login
- **Database**: PostgreSQL via `pg` connection pool in `src/services/database.ts` using `DATABASE_URL`; pgvector extension available for vector embeddings
- **Middleware**: CORS (`*`) applied in `src/middleware/index.ts`

### Key Tech Choices
- Backend uses ES modules (`"type": "module"` in package.json); use `import`/`export` throughout
- Backend TypeScript targets ES2022, compiles to `dist/`; `tsx` is used for dev execution (no compile step)
- Frontend TypeScript targets ES2020 with `"moduleResolution": "bundler"` for Vite compatibility
- Apollo Server v3 (Express integration via `apollo-server-express`, not v4's standalone server)
