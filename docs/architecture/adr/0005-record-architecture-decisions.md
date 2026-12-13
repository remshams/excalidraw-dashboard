# 0005: record architecture decisions

## Status

Accepted

## Date

2026-12-13

## Context

ADRs 0001 to 0004 recorded single decisions, each in its own shape: some put the
status on one line, none gave a date, and the index had no status column. The
decisions the project started from, such as running the server's TypeScript
without a build or the quality gates, lived only in `AGENTS.md` and the
architecture document, without their reasons. The other projects that follow the
same architecture docs standard keep their records in one format with rules for
changing them.

## Decision

Record architecture decisions as short Markdown ADRs in
`docs/architecture/adr/`, using Status, Date, Context, Decision and
Consequences. The [README](README.md) indexes every record with its status.
Accepted records are immutable apart from typo fixes and superseding status
notes. A changed decision needs a new record that links the old one; partial
replacements name the clauses they supersede. The
[architecture document](../architecture.md) describes the current structure.
Routine implementation choices stay in commit messages and code review.

ADRs 0001 to 0004 keep their decisions. Their status moves into a Status
section, and each gets a Date section with the day it was added. ADRs 0006 to
0009 record the decisions the project started from.

## Consequences

Contributors can find why a rule exists and what replaced it. Each significant
decision adds a file and an index entry; ordinary changes need neither.
