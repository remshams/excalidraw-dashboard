# 0008: gate changes with Biome, Stylelint, Fallow, mutants and end-to-end tests

## Status

Accepted

## Date

2026-12-13

## Context

Agents write most changes. Passing tests alone do not show that the tests check
behavior, and a growing function can keep full coverage while becoming hard to
change. The client and the server must not import each other, and CSS modules
should use the design tokens instead of raw values. The checks have to run the
same way locally and in CI, and a full mutation run takes too long to repeat on
every pull request.

## Decision

`pnpm check` runs every gate except mutation and end-to-end tests:

- `tsc` for the client, the server and the end-to-end tests.
- Biome for lint and formatting, including the rule that imports `shared`
  through `#shared/*`.
- Stylelint, which fails when a CSS module uses a raw value where a design token
  exists.
- Vitest, then the production build.
- Fallow for dead code, duplicates, the zone boundaries in `.fallowrc.json` and
  health, with a CRAP limit of 12 from fresh V8 coverage.

`fallow mutation` with the Vitest runner checks mutants. Pull requests gate
changed code against their base; `pnpm mutation` does the same locally against
`origin/main`, or `MUTATION_BASE`. The minimum score lives in the `mutation`
script. Raise it as coverage improves; never lower it to pass a change. A full
run (`pnpm mutation:all`) is manual in CI through `workflow_dispatch`.

Playwright runs black-box end-to-end tests in Chromium against the production
build, the server and a fresh database (`pnpm e2e`).

CI runs the gates in the jobs `test`, `lint`, `fallow`, `e2e` and `mutation`. An
aggregate `ci-success` job fails when any of them failed or was cancelled.

## Consequences

A surviving mutant, a complex untested function or a forbidden import blocks a
merge, so tests have to check behavior, not just run code. The end-to-end tests
are slow, so they stay out of `pnpm check` and run in their own CI job.
Contributors need Chromium for Playwright locally.
