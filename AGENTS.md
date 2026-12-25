# AGENTS.md

excalidraw-dashboard is a self-hosted Excalidraw with a list of drawings, for one user. A React client autosaves each drawing to a small Hono server that stores it in SQLite. The [README](README.md) has the commands and settings, and the [architecture document](docs/architecture/architecture.md) and its [decision records](docs/architecture/adr/README.md) explain the code.

## Design

- Keep the project small. Don't add layers, interfaces or folders just to match a pattern ([ADR 0009](docs/architecture/adr/0009-organize-code-by-feature.md)).
- Split code by feature, not by technical role: no `components/`, `hooks/` or `services/` folders.
- Use the terms from the [domain language](docs/architecture/architecture.md#domain-language), such as `scratchpad` and `scene`, in code, docs and UI text, without synonyms.
- Use the spacing scale (`--space-*`) for padding, margins and gaps.
- Render Excalidraw only through `Editor.tsx`, with `key={drawing.id}`. Only `preview.ts` also uses it, to export the preview image. Don't change the stored scene format (`serializeAsJSON(..., "local")`).
- When modules, dependencies, processes, external systems or the HTTP API change, update the architecture document in the same change with the `architecture-docs` skill. Nothing checks it.

## Trust model

- The app has no login. Trust its one user, their network and the configuration. Handle realistic failures only: no permission probes, rate limits or handling for speculative race conditions ([ADR 0007](docs/architecture/adr/0007-keep-the-project-small-and-trust-local-input.md)).
- When another tab changed a drawing, asking the user to reload is fine.
- Parse a request body once, where it enters the server, and check only what the code needs in order to work.
- Failures must still speak: show the user a short message that names what failed, and answer a refused request with a status and a reason.

## Tests

- Run `pnpm check` before you commit. Before handoff, also run `pnpm e2e` and `pnpm mutation`, which it leaves out. Never lower the minimum mutation score.
- To try the app by hand, set `PORT` and a scratch `DATA_DIR`, so that you don't touch real drawings.
- E2E tests use the app only through its UI, HTTP API or CLI. Write each test as `test.step` blocks named after what the user does or sees, and keep helpers free of `test.step`.
- E2E tests share one database. Name everything with `uniqueName`, and don't assume a list is empty.

## Issues and pull requests

- Besides the cases in the `pull-request-description` skill, a PR needs the `human review required` label when it changes how drawings are saved, renamed or deleted, how the app is built or started, or module boundaries, or relies on Excalidraw or browser behavior that nobody checked in the running app. Merge a PR with the label only after the maintainer approves it.
- Keep the content of private drawings out of issues and PRs.
