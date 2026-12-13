# 0009: organize code by feature with a small DDD subset

## Status

Accepted

## Date

2026-12-13

## Context

excalidraw-dashboard owns its data: drawings and tags live in its database and
nowhere else. Some Domain-Driven Design terms describe that model well, such as
the drawing as an aggregate root and the scene as a value object. Full tactical
DDD, with application and domain services, bounded-context maps, domain events
and a layer per role, would add folders and words without adding safety at this
size. The other small projects keep a subset of DDD for the same reason.

## Decision

Use this subset only:

- **Feature split.** Code is grouped by feature, not by technical layer. In the
  client, `src/client/drawings/` holds the drawings feature, with `catalog/` and
  `editor/` inside it; each folder keeps its components, hooks, API calls and
  tests together. The zones `client`, `server`, `shared` and `e2e` in
  `.fallowrc.json` enforce that client and server import only `shared`.
- **Ubiquitous language.** The terms in the architecture document, such as
  drawing, scratchpad, scene, preview, tag and tag filter, are used the same way
  in code, docs, UI text and conversation.
- **Parse input once.** The server parses each request body where it enters,
  into the request type in `src/shared/` or a 400, and passes the typed value on.
- **Types for closed sets of states**, as unions: `TagColor`, the reasons a tag
  label is invalid, and `DrawingSummary`, which is either a saved drawing or a
  scratchpad.
- **Entity, aggregate, value object and repository** name what exists: drawings
  and tags are entities and the roots of their aggregates, the scene and the
  preview are value objects, and the server's stores are repositories that keep
  SQL out of the rest of the code. Describe other modules by what they do.

Don't add layers, interfaces, mapping types or folders just to match a pattern.

## Consequences

A feature's code sits in one folder, and the module diagrams show the
dependency rule directly. The compiler catches an unknown tag colour or a
scratchpad used where a saved drawing is needed. Modules such as the search or
the tag filter are described by what they do, not by a DDD role.
