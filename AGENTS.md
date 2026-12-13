# AGENTS.md

excalidraw-dashboard is a self-hosted Excalidraw with a list of drawings, for one
user. The React client embeds `@excalidraw/excalidraw` and autosaves each drawing
to a small Hono server that stores scenes in SQLite (`node:sqlite`). Node >= 24
runs the server's TypeScript directly; only the client has a build step (Vite).

Run `pnpm dev` for the Vite dev server with the API behind its proxy. For
production, run `pnpm build && pnpm start`; the server then serves the build and
the API on `PORT` (default 3001) and stores the database in `DATA_DIR` (default
`./data`).

## Architecture documentation

Start with [the architecture document](docs/architecture/architecture.md). Use the
`architecture-docs` skill to change it, and update it in the same change when
modules, dependencies, processes, external systems or the HTTP API change. The
[ADR index](docs/architecture/adr/README.md) records decisions and explains when
to add or supersede a record. `architecture.html` is generated from
`architecture.md`; regenerate it in the same change and never edit it by hand.

## General

- Always apply the `unslop` skill when writing or editing any text (responses, code comments, docs, commit messages, etc.)

## Domain language

excalidraw-dashboard owns its data: drawings and tags live in its database and
nowhere else. Keep this subset of Domain-Driven Design and no more
([ADR 0009](docs/architecture/adr/0009-organize-code-by-feature.md)):

- Use the project's ubiquitous language: the words the domain uses, such as
  `drawing`, `scratchpad`, `scene`, `preview`, `tag` and `tag filter`. Use the
  same word in code, docs, UI text and conversation, and don't switch between
  synonyms for one concept.
- Organize code by feature, not by layer; see Code organization.
- Parse a request body once, where it enters the server, into its request type
  from `src/shared/` or a 400 that says why, and pass the typed value on.
- Give a closed set of known states its own union type, such as `TagColor` or
  `DrawingSummary` (a saved drawing or a scratchpad), instead of raw strings or
  booleans.
- Name what exists by its DDD role where it has one: drawings and tags are
  entities and the roots of their aggregates, the scene and the preview are
  value objects, and the server's stores are repositories that keep SQL out of
  the rest of the code. Describe other modules by what they do. Don't add
  layers, interfaces, mapping types or folders just to match a pattern; keeping
  the project small wins.

## Code organization

- Split code by feature, not by technical layer. Keep a feature's components,
  hooks, API calls and tests together, as `src/client/drawings/` does. Don't add
  folders such as `components/`, `hooks/` or `services/` that collect one
  technical role across features.
- Keep the zones from `.fallowrc.json`: `client` and `server` may import `shared`,
  never each other. `pnpm fallow:architecture` enforces this.
- Import `shared` through the `#shared/*` alias from `package.json` `imports`,
  such as `#shared/tags.ts`. Biome rejects a relative path into `shared`. Imports
  inside the client stay relative.
- Use `.ts` extensions in relative imports. The server runs without a build, and
  the client config allows the same style.
- Server code must use erasable TypeScript only: no enums, namespaces or
  parameter properties.

## React

- Write function components and hooks. Move state and effects out of components
  into feature hooks (`use-*.ts`) once a component grows beyond rendering.
- Style a component in a CSS module next to it, such as `DrawingList.module.css`,
  with camelCase class names. Keep only what the whole client shares in
  `src/client/styles.css`: fonts, design tokens, base rules and the focus ring.
- Use the design tokens from `styles.css` for colors, font sizes, line heights,
  font weights, border and outline widths and corner radii, such as
  `var(--radius-md)`. `pnpm lint:css` fails on a raw value there. It doesn't
  check the `font` shorthand, so write `font-size`, `font-weight` and
  `line-height` separately. A value only one component needs goes in a named
  custom property in its module, or behind a `stylelint-disable-next-line`
  comment that gives the reason.
- Use the spacing scale (`--space-xs` to `--space-xl`) for padding, margins,
  gaps and offsets. It isn't linted, because layout sometimes needs a one-off
  value. Element sizes such as a card's minimum width, and pixel offsets such as
  `outline-offset`, stay raw values.
- Treat Excalidraw as a black box behind `Editor.tsx`. Render it with
  `key={drawing.id}` so switching drawings remounts it with fresh initial data.
- Keep the Excalidraw serialization format (`serializeAsJSON(..., "local")`) as
  the stored scene. It matches exported `.excalidraw` files.
- Test components through what the user sees, with Testing Library queries by
  role and accessible name. Mock `api.ts` and `Editor.tsx` rather than `fetch` or
  Excalidraw internals in component tests.

## Development

Keep the project small and simple. Handle realistic failure modes only; avoid
speculative edge-case and race-condition hardening. See the Trust model section
for local input. Simple doesn't mean sloppy: the quality bar stays the same,
with correct behavior, clear errors, tests and the checks below.

Use pnpm. Run `pnpm format` to fix formatting. Run
`pnpm exec playwright install chromium` once before the first `pnpm e2e`.

To check a change in the running app by hand, use the `agent-browser` skill in
`.agents/skills/`. It needs the `agent-browser` CLI on the `PATH`; install it once
per machine, for example with `mise use -g npm:agent-browser`, and run
`agent-browser install` if no Chrome or Chromium is installed. Start the app with
`pnpm build && pnpm start`, and set `PORT` and a scratch `DATA_DIR` so the check
doesn't touch real drawings. Such a check doesn't replace an e2e test; add one for
behavior that must keep working. Update the skill with
`pnpm dlx skills update agent-browser`.

## Validation

- Run `pnpm check` before committing. After completing a task or feature, run
  `pnpm check`, `pnpm e2e` and the changed-code mutation check `pnpm mutation`
  before handoff.
- `pnpm check` covers typecheck, Biome lint and formatting, the design-token
  check on CSS modules (Stylelint), Vitest, the production build and all Fallow
  gates (dead code, duplicates, architecture boundaries and health with a CRAP
  limit of 12 from fresh coverage).
- `pnpm e2e` runs the Playwright end-to-end tests. They build the client, start
  the server on port 3101 with a fresh database in `.e2e-data/`, and run in
  Chromium. `pnpm check` doesn't run them; CI runs them in its own `e2e` job.
- `pnpm mutation` checks the mutants in changed code against `origin/main`,
  configurable through `MUTATION_BASE`. The minimum score lives in the
  `mutation` script. Raise it as coverage improves; do not lower it to pass
  changes. A full run, `pnpm mutation:all`, is optional locally.
- Treat type errors, lint and formatting findings, raw CSS values where a token
  exists, failing tests, Fallow findings, CRAP scores above the limit and a
  mutation score below the minimum as failures. Report any that cannot be
  resolved.

## End-to-end tests

- Write E2E tests as black-box tests. Drive the application only through its
  public interface (CLI, HTTP API, or UI) and assert only on externally
  observable results such as output, exit codes, responses, persisted files, or
  rendered UI.
- Do not import internal modules, call internal functions, mock internal
  components, or inspect internal state from E2E tests. Set up preconditions
  through the public interface where possible. Test harness code that starts real
  external dependencies (servers, databases, proxies) is fine.
- Keep the tests in `e2e/`. Its Fallow zone may import nothing from `src/`, so
  `pnpm fallow:architecture` fails on an internal import.
- Find elements by role and accessible name.
- Group each test's actions and checks into `test.step` blocks written in the
  test itself, named after what the user does or sees, so the test and its report
  read as a scenario.
- Put user actions, shared checks and locators in plain helpers without
  `test.step`, one file per feature and interface: `e2e/drawings-ui.ts` for the
  UI, and `e2e/drawings-api.ts` and `e2e/tags-api.ts` for the HTTP API.
- The tests share one server and database and run one at a time. Give every
  drawing and tag a unique name with `uniqueName` from `e2e/unique-name.ts`, and
  don't assume a list is empty.

## GitHub issues

Follow the [GitHub issue guide](docs/github-issues.md) when creating or updating an
issue. Apply the `unslop` skill to the title and body before publishing.

## Pull request descriptions

Follow the [pull request description guide](docs/pull-request-descriptions.md)
when creating or updating a PR description. Apply the `unslop` skill before
publishing it. When you open a PR, decide whether it needs the `human review required`
label, as the guide describes, and set it.

Merge a PR with the label only after the maintainer approves it, through a GitHub review
or a message. Merge a PR without the label once CI passes and its CodeRabbit review is
handled. Leave the label on after approval.

## CodeRabbit

- CodeRabbit does not review pull requests automatically. Each PR gets one
  CodeRabbit review.
- Request it only when the PR is finished: your own review rounds are done, CI
  passes, and the branch is rebased onto its base. For a stack, wait until every
  layer is finished, then request one review per layer. Use
  `gh pr comment <n> --body "@coderabbitai review"`.
- Fix all actionable findings in one push and add a regression test for every fix
  that changes behavior. Reply on each thread with the commit that fixes it, or the
  reason for declining.
- Before replying, review the fix commits against the commit CodeRabbit reviewed,
  and check that each "Fixed in <sha>" reply points to a commit that addresses that
  finding.
- Do not request another review, except when a fix changes production behavior for
  a Major or Critical finding. Then request one incremental review with
  `@coderabbitai review`.
- If CodeRabbit replies that the rate limit is exceeded, wait the stated time, then
  trigger the request again. Count from when its message was posted; the number in
  it does not count down.

## Trust model

excalidraw-dashboard serves one user on a machine and network they control, and
has no login. Design for that user, not for teams or shared accounts
([ADR 0007](docs/architecture/adr/0007-keep-the-project-small-and-trust-local-input.md)):

- The configuration (`PORT`, `DATA_DIR`, the container setup) is set up properly.
- The app is published only where everyone who can reach it may read and change
  every drawing, such as a private network.
- Only the user's own browser tabs change the data. If another tab changed a
  drawing, asking the user to reload is acceptable.

Do not add in-depth validation or defensive checks for local input: no
permission probes, symlink hardening, rate limits or speculative race-condition
handling. Validate only what the code needs in order to work, such as the shape
of a request body and the tag rules in `src/shared/tags.ts`.

Failures must still speak: show the user a short message that names what failed,
such as a save, and answer a refused request with a status and a text that say
why.

## Commits

- Use Conventional Commits: `<type>(<scope>): <description>`, e.g. `feat(DrawingList): ...`.
  Valid types: `feat`, `fix`, `refactor`, `chore`, `build`, `docs`, `perf`, `test`,
  `style`, `ci`, `revert`.
- Include the affected component or module name as the scope, in PascalCase.
- For e2e changes, prefix the component/module scope with `e2e-`, e.g.
  `feat(e2e-DrawingList): ...`.
- Unless instructed otherwise, commit changes in meaningful implementation chunks.
- Never mix files from different components or modules in one commit. Each commit
  must have a single component/module scope. Split changes across modules into
  separate commits. Repository moves and codebase formatting may each use one commit.
