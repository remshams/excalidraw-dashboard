import { describe, expect, it } from "vitest";
import type { SavedDrawingSummary } from "#shared/drawings.ts";
import { sortDrawings } from "./drawing-order.ts";

const drawing = (name: string, updatedAt: string): SavedDrawingSummary => ({
	id: name,
	name,
	createdAt: "",
	updatedAt,
	previewUpdatedAt: null,
	tagIds: [],
});

const drawings = [
	drawing("roadmap", "2026-12-01T10:00:00.000Z"),
	drawing("Auth flow", "2026-12-03T10:00:00.000Z"),
	drawing("Kitchen", "2026-12-01T10:00:00.000Z"),
	drawing("Ärger", "2026-11-01T10:00:00.000Z"),
];

const names = (list: SavedDrawingSummary[]) => list.map(({ name }) => name);

describe("sortDrawings", () => {
	it("puts the most recently edited drawing first", () => {
		expect(names(sortDrawings(drawings, "last-edited"))).toEqual([
			"Auth flow",
			"Kitchen",
			"roadmap",
			"Ärger",
		]);
	});

	it("orders drawings edited at the same time by name", () => {
		const tied = [drawings[0], drawings[2]];
		expect(names(sortDrawings(tied, "last-edited"))).toEqual([
			"Kitchen",
			"roadmap",
		]);
	});

	it("orders by name as the reader expects, case and accents aside", () => {
		expect(names(sortDrawings(drawings, "name"))).toEqual([
			"Ärger",
			"Auth flow",
			"Kitchen",
			"roadmap",
		]);
	});

	it("leaves the given list as it was", () => {
		const given = [...drawings];
		sortDrawings(given, "name");
		expect(given).toEqual(drawings);
	});
});
