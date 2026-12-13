import { useState } from "react";
import type { DrawingOrder } from "./drawing-order.ts";

/**
 * The landing page's order of the drawings, last edited first to begin with.
 * `App` holds it, so it stays set while a drawing is open; a reload brings back
 * the last edited first.
 */
export function useDrawingOrder() {
	const [order, setOrder] = useState<DrawingOrder>("last-edited");
	return { order, setOrder };
}

export type DrawingOrderState = ReturnType<typeof useDrawingOrder>;
