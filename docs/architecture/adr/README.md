# Architecture decision records

This directory holds excalidraw-dashboard's architecture decisions. Each record
is one Markdown file named `NNNN-kebab-title.md`, numbered in decision order. Use
the [template](template.md), with five sections: Status, Date, Context, Decision
and Consequences. A record may add an Alternatives section before Consequences.
No front matter is needed. ADRs 0002 and 0003 predate the template and have no
Consequences section; as accepted records, they keep the sections they were
written with.

## When to write a record

Record decisions that change module responsibilities or dependencies, the HTTP
API contract between client and server, the stored scene format or the SQLite
schema, how the app is built, deployed and run, or the quality gates
contributors must follow. Explain the constraint, the choice and the tradeoff.
Test names, routine dependency bumps and implementation details within an
existing module belong in commits and code review.

## Rules

- A record starts as Proposed. Once approved, its status becomes Accepted.
- Accepted records are immutable. Fixing a typo is fine; changing the decision
  requires a new record.
- If a whole decision changes, keep the old content and update only its Status
  to `Superseded by ADR NNNN`, linking the replacement.
- If only part changes, use `Partially superseded by ADR NNNN; all other decisions
  remain accepted.` The replacement must name the clauses it supersedes and link
  the old record.
- Add each record to the index and keep its status current.

## Index

Records 0005 to 0009 were written up on 2026-12-13 for decisions made while the
project was first built; their Date is the date they were recorded.

| Record                                                       | Title                                                                    | Status   |
| ------------------------------------------------------------ | ------------------------------------------------------------------------ | -------- |
| [0001](0001-version-preview-urls.md)                         | Version preview URLs with their own timestamp                            | Accepted |
| [0002](0002-number-schema-migrations.md)                     | Number schema migrations with `PRAGMA user_version`                      | Accepted |
| [0003](0003-tag-tray-as-modal-dialog.md)                     | Show the Tags tray as an anchored modal dialog                           | Accepted |
| [0004](0004-scratchpads-as-unnamed-drawings.md)              | Scratchpads are drawings without a name, stored on their first stroke    | Accepted |
| [0005](0005-record-architecture-decisions.md)                | Record architecture decisions                                            | Accepted |
| [0006](0006-react-client-and-hono-server-on-sqlite.md)       | Build a React client and a Hono server that runs TypeScript on SQLite    | Accepted |
| [0007](0007-keep-the-project-small-and-trust-local-input.md) | Keep the project small and trust local input                             | Accepted |
| [0008](0008-quality-gates.md)                                | Gate changes with Biome, Stylelint, Fallow, mutants and end-to-end tests | Accepted |
| [0009](0009-organize-code-by-feature.md)                     | Organize code by feature with a small DDD subset                         | Accepted |
| [0010](0010-limit-file-size-and-fixed-waits.md)              | Limit file size and fixed waits with Biome                               | Accepted |
