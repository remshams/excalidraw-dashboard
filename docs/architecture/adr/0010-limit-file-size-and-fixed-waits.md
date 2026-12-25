# 0010: limit file size and fixed waits with Biome

## Status

Accepted

## Date

2026-12-25

## Context

Agents write most changes, and files grow slowly without anybody noticing. A
test that waits a fixed time is slow, and flaky when the machine is slower than
expected. The `font` shorthand gets a raw size, weight or line height past the
design-token check of [ADR 0008](0008-quality-gates.md). A written rule alone
doesn't stop any of these.

## Decision

The existing linters check all three, so `pnpm check` and the `lint` CI job
include them:

- Biome's `noExcessiveLinesPerFile` allows 800 lines in a production file and
  1,500 in a test, test support or end-to-end file. There is no list of
  exceptions: a file over the limit is split by feature or responsibility.
- The Biome plugin `lint/fixed-wait.grit` rejects a fixed wait in a test. A wait
  whose time is what the test needs, such as to show that nothing happens, stays
  with a `biome-ignore lint/plugin/fixed-wait: <reason>` comment.
  `setTimeout(resolve, 0)` only lets pending work finish and is allowed.
- Stylelint rejects the `font` shorthand in CSS modules.

A separate script would allow our own message for long files, but it would be
more code to keep than a built-in rule.

## Consequences

A long file, an unexplained wait or a `font` shorthand fails lint. The plugin
matches the usual spellings of a call, so it misses others, such as a wait behind
a renamed import or a helper, and it can't judge whether a reason is good. Review
covers those.
