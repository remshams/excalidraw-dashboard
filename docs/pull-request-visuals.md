# Pull request visuals

Pick the smallest view that makes the key point clear. Most PRs need one visual, some need two, and none needs every type below. Keep only the calls, files, modules, props, states, and boundaries the reviewer needs to follow the change, and place each visual next to the short text it supports.

The visual types and examples below are adapted from the `show-me` skill by [Dex Horthy](https://github.com/dexhorthy) ([HumanLayer](https://github.com/humanlayer/humanlayer)), via the `pr` skill in [mattpocock/skills](https://github.com/mattpocock/skills).

## Pseudocode

Use for logic or an algorithm.

```text
on(scene change)
  wait until the user pauses
  if the drawing is a scratchpad and the scene is empty
    store nothing
  else
    send the scene to the server
```

## Call tree

Use for runtime control flow.

```text
useAutosave
  createSaveScheduler
    flush
      updateDrawing    (PUT /api/drawings/:id)
  usePreview
    savePreview        (PUT /api/drawings/:id/preview)
```

## Component tree

Use for UI structure. Include the state and module boundaries that matter.

```text
<App> (src/client/App.tsx)
  <DrawingList> (catalog/list/)
    useDrawings()
    <FilterRow> (catalog/filter/)
    <DrawingTagsButton> (catalog/tags/drawing-tags/)
```

## File tree

Use for file responsibilities or a broad refactor. Keep it shallow.

```text
src/
├── client/     # React UI: landing page and editor
├── server/     # HTTP API and the drawing and tag repositories
└── shared/     # API types and the tag rules
```

## Mermaid diagram

Use for interaction between modules or processes, control flow, or data flow. GitHub renders `mermaid` code blocks as diagrams.

```mermaid
sequenceDiagram
    participant Editor as editor
    participant Server as drawing-routes
    participant Store as drawing-store
    Editor->>Server: PUT /api/drawings/:id
    Server->>Store: update the scene
    Store-->>Server: drawing summary
    Server-->>Editor: 200 with the summary
```

## Diff sketch

Use a `diff` block when the point is what changes and the surrounding shape already exists. Give the diff the shape of the topic: a component tree, a file tree, a call tree, control flow, or an API contract.

A component change:

```diff
 <DrawingList>
   <FilterRow>
   <DrawingCard>
     <NameField />
+    <DrawingTagsButton />
```

A file layout change:

```diff
 src/client/drawings/catalog/
 ├── list/
+├── filter/
+│   └── tag-filter.ts    # keeps drawings that carry a selected tag
 └── tags/
```

A call tree change:

```diff
 useAutosave
   createSaveScheduler
     flush
-      updateDrawing
+      if the drawing is stored
+        updateDrawing
+      else
+        createDrawing
```

An API contract change:

```diff
 GET /api/drawings
 [{
   "id": "…",
   "name": "Roadmap",
   "previewUpdatedAt": "…",
+  "tagIds": ["…"]
 }]
```

## Whole code block

Show the whole block when most of it is new, when leaving out context would hide ownership or order, or when the reviewer needs the exact target shape.

```ts
/** Two labels with the same key name the same tag, whatever their case. */
export const tagLabelKey = (label: string): string =>
	label.trim().toLowerCase();
```
