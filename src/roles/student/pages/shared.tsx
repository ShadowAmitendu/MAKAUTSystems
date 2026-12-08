import type { ReactNode } from "react";

export function SubpageHeader({
	title,
	description,
	action,
}: {
	title: string;
	description: string;
	action?: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div className="space-y-1">
				<h1 className="font-heading text-xl font-semibold tracking-tight text-foreground">
					{title}
				</h1>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
			{action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
		</div>
	);
}

export function StatusPill({
	children,
	tone = "neutral",
}: {
	children: ReactNode;
	tone?: "success" | "warning" | "neutral";
}) {
	const styles =
		tone === "success"
			? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
			: tone === "warning"
				? "bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
				: "bg-muted text-muted-foreground";

	return (
		<span
			className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles}`}>
			{children}
		</span>
	);
}
