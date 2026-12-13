import { Excalidraw, restore, serializeAsJSON } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useState } from "react";
import type { Drawing, DrawingSummary } from "#shared/drawings.ts";
import { useAutosave } from "./use-autosave.ts";
import { usePreview } from "./use-preview.ts";

type EditorProps = {
	drawing: Drawing;
	/** Whether the drawing is a new scratchpad the server doesn't have yet. */
	isNew: boolean;
	/** Display only: Excalidraw leaves the theme out of the stored scene. */
	theme?: "light" | "dark";
	onSaved: (summary: DrawingSummary) => void;
	onError: (error: unknown) => void;
};

/** Edits one drawing. Render it with `key={drawing.id}` so switching drawings remounts it. */
export function Editor({
	drawing,
	isNew,
	theme,
	onSaved,
	onError,
}: EditorProps) {
	const [initialData] = useState(() =>
		drawing.scene ? JSON.parse(drawing.scene) : null,
	);
	// Excalidraw fills in defaults when it loads a scene, and writes this page's
	// origin into it, so its first onChange can differ from the stored scene
	// without an edit. Saves compare with the scene as Excalidraw loads it, with
	// the options its component passes.
	const [loadedScene] = useState(() => {
		if (!initialData) return null;
		const { elements, appState, files } = restore(initialData, null, null, {
			repairBindings: true,
		});
		return serializeAsJSON(elements, appState, files, "local");
	});
	const { schedule, settle } = useAutosave(
		drawing,
		isNew,
		{ onSaved, onError },
		loadedScene,
	);
	usePreview(drawing, settle, onSaved);

	return (
		<Excalidraw
			initialData={initialData}
			theme={theme}
			// The app follows the system's theme, so Excalidraw's own toggle stays hidden.
			UIOptions={{ canvasActions: { toggleTheme: false } }}
			onChange={(elements, appState, files) =>
				schedule(
					serializeAsJSON(elements, appState, files, "local"),
					elements.some((element) => !element.isDeleted),
				)
			}
		/>
	);
}
