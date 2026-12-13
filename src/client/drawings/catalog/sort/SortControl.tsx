import { type ComponentType, useId } from "react";
import { ClockIcon, SortByNameIcon } from "../../icons.tsx";
import type { DrawingOrder } from "./drawing-order.ts";
import styles from "./SortControl.module.css";

const OPTIONS = [
	{ order: "last-edited", label: "Last edited", Icon: ClockIcon },
	{ order: "name", label: "Name", Icon: SortByNameIcon },
] as const satisfies {
	order: DrawingOrder;
	label: string;
	Icon: ComponentType;
}[];

type SortControlProps = {
	order: DrawingOrder;
	onChange: (order: DrawingOrder) => void;
};

/**
 * "Sort by" and the orders as two joined radio buttons, the chosen one inked
 * solid. On a small screen only their icons show.
 */
export function SortControl({ order, onChange }: SortControlProps) {
	const words = useId();
	const group = useId();

	return (
		<div className={styles.control}>
			<span id={words} className={styles.words}>
				Sort by
			</span>
			<div role="radiogroup" aria-labelledby={words} className={styles.options}>
				{OPTIONS.map(({ order: option, label, Icon }) => (
					<label key={option} className={styles.option} title={label}>
						<input
							type="radio"
							name={group}
							className={styles.radio}
							checked={order === option}
							onChange={() => onChange(option)}
						/>
						<Icon />
						<span className={styles.label}>{label}</span>
					</label>
				))}
			</div>
		</div>
	);
}
