import type { DrawingSummary } from "#shared/drawings.ts";

/**
 * When the drawing was last edited, short enough for a card on a phone, such as
 * "Edited 12/13/26, 7:57 PM".
 */
export const editedLabel = ({ updatedAt }: DrawingSummary): string =>
	`Edited ${new Date(updatedAt).toLocaleString(undefined, {
		dateStyle: "short",
		timeStyle: "short",
	})}`;
