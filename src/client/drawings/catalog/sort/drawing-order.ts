import type { SavedDrawingSummary } from "#shared/drawings.ts";

/** How the landing page orders the drawings. */
export type DrawingOrder = "last-edited" | "name";

/** By name as the reader expects, case ignored. */
const byName = (a: SavedDrawingSummary, b: SavedDrawingSummary) =>
	a.name.localeCompare(b.name, undefined, { sensitivity: "base" });

/** Most recently edited first, names breaking a tie. */
export const byLastEdited = (a: SavedDrawingSummary, b: SavedDrawingSummary) =>
	b.updatedAt.localeCompare(a.updatedAt) || byName(a, b);

/** The drawings in the order, as a new list. */
export const sortDrawings = (
	drawings: SavedDrawingSummary[],
	order: DrawingOrder,
): SavedDrawingSummary[] =>
	[...drawings].sort(order === "name" ? byName : byLastEdited);
