# 0006: build a React client and a Hono server that runs TypeScript on SQLite

## Status

Accepted

## Date

2026-12-13

## Context

One person self-hosts the app to keep their Excalidraw drawings in one place.
It should start with one command, store its data in one folder that is easy to
back up, and need no database server. The editor is Excalidraw, which ships as
a React component.

## Decision

- The client is a React app that embeds `@excalidraw/excalidraw`. Vite builds
  it; it is the only part with a build step.
- The server is a Hono app on `@hono/node-server`. Node 24 runs its TypeScript
  directly through type stripping, so the server code uses erasable syntax only
  (`erasableSyntaxOnly` in `tsconfig.server.json`) and `.ts` import extensions.
  `tsc` checks types separately.
- The server stores drawings and tags in one SQLite file in `DATA_DIR` through
  `node:sqlite`, so it needs no native module or ORM.
- In production one process serves the client build and the API on `PORT`. The
  `Dockerfile` packages that process.
- Client and server share types and rules through `src/shared/`, imported as
  `#shared/*`.

## Consequences

The server has no generated JavaScript to keep current, and the data is one
file. Running TypeScript without a build doesn't check types, so `pnpm check`
has to. Node 24 is the minimum version. `node:sqlite` is synchronous, which is
fine for one user.
