# 0007: keep the project small and trust local input

## Status

Accepted

## Date

2026-12-13

## Context

One person uses the app, on a machine and network they control. The app has no
login. Defensive checks against that person, or hardening against races between
their own tabs, would make the code much larger than its job and harder to test.

## Decision

The app assumes good user and operator behavior:

- The configuration (`PORT`, `DATA_DIR`, the container setup) is set up properly.
- The app is published only where everyone who can reach it may read and change
  every drawing, such as a private network.
- Only the user's own browser tabs change the data. When another tab changed a
  drawing, asking the user to reload is enough.

Do not add in-depth validation or defensive checks for local input: no
permission probes, symlink hardening, rate limits or speculative race-condition
handling. Validate only what the code needs in order to work: the server checks
the shape of each request body and the tag rules in `src/shared/tags.ts`, and
refuses a body it can't use with a 400 that says why, or a 409 when its tag
label or drawing ID is taken. A preview image gets a 415 when it isn't a PNG and
a 413 above its size limit. A scene has no size limit, because scenes with
embedded images can be large.

Failures must still speak: show the user a short message that names what
failed, such as a save, and return a status and text that say why.

## Consequences

The code stays small. A wrong configuration gives a clear error, but the app
does not protect against someone who may reach it on purpose. A proposal for a
new check needs a realistic failure, not a hypothetical attacker. The
`AGENTS.md` Trust model section states the same rule for contributors.
