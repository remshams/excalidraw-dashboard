import { expect, test } from "@playwright/test";
import {
	createDrawingThroughApi,
	storeSceneThroughApi,
} from "./drawings-api.ts";
import {
	drawingCard,
	drawingCards,
	goToAllDrawings,
	openApp,
	openDrawingFromCard,
	renameDrawing,
	searchDrawings,
	sortDrawingsBy,
	sortOption,
} from "./drawings-ui.ts";
import { uniqueName } from "./unique-name.ts";

test("sort the drawings by when they were last edited or by name", async ({
	page,
	request,
}) => {
	const apple = uniqueName("Apple");
	const tag = apple.slice("Apple ".length);
	const banana = `Banana ${tag}`;
	const cherry = `Cherry ${tag}`;

	await test.step(`${banana} is edited after ${apple} was created`, async () => {
		const bananaId = await createDrawingThroughApi(request, banana);
		await createDrawingThroughApi(request, apple);
		await storeSceneThroughApi(
			request,
			bananaId,
			JSON.stringify({ type: "excalidraw", elements: [] }),
		);
		await openApp(page);
		await searchDrawings(page, tag);
	});

	await test.step(`the last edited drawing, ${banana}, comes first`, async () => {
		await expect(sortOption(page, "Last edited")).toBeChecked();
		await expect(drawingCards(page)).toHaveText(["New drawing", banana, apple]);
		await expect(drawingCard(page, banana)).toContainText("Edited ");
	});

	await test.step("sorting by name puts the drawings in alphabetical order", async () => {
		await sortDrawingsBy(page, "Name");
		await expect(drawingCards(page)).toHaveText(["New drawing", apple, banana]);
	});

	await test.step(`the order stays after opening ${banana} and going back`, async () => {
		await openDrawingFromCard(page, banana);
		await goToAllDrawings(page);
		await expect(sortOption(page, "Name")).toBeChecked();
		await expect(drawingCards(page)).toHaveText(["New drawing", apple, banana]);
	});

	await test.step("a reload brings back the last edited first", async () => {
		await openApp(page);
		await searchDrawings(page, tag);
		await expect(sortOption(page, "Last edited")).toBeChecked();
		await expect(drawingCards(page)).toHaveText(["New drawing", banana, apple]);
	});

	await test.step(`renaming ${apple} to ${cherry} counts as an edit and moves it first`, async () => {
		await renameDrawing(page, apple, cherry);
		await expect(drawingCards(page)).toHaveText([
			"New drawing",
			cherry,
			banana,
		]);
	});
});
