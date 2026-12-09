import { useState } from "react";
import {
	IconCalendar,
	IconExternalLink,
	IconFileText,
	IconSearch,
	IconX,
} from "@tabler/icons-react";
import { PortalHeader } from "@/components/PortalHeader";
import { Badge } from "@/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface ExamRoutineItem {
	id: number;
	title: string;
	session: string;
	programme: string;
	url: string;
	isNew?: boolean;
}

const EXAM_ROUTINES: ExamRoutineItem[] = [
	{
		id: 1,
		title: "Routine for Even Semester B.Voc Examinations 2025–26",
		session: "2025–26",
		programme: "B.Voc",
		url: "https://makautexam.net/routine.html",
		isNew: true,
	},
];

interface RoutinePageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
}

export function RoutinePage({
	theme,
	onToggleTheme,
	onBackHome,
}: RoutinePageProps) {
	const [query, setQuery] = useState("");

	const normalizedQuery = query.trim().toLowerCase();
	const filteredRoutines = EXAM_ROUTINES.filter((item) => {
		if (!normalizedQuery) return true;
		return `${item.title} ${item.session} ${item.programme}`
			.toLowerCase()
			.includes(normalizedQuery);
	});

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#routine-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Examination Routine"
			/>

			<main
				id="routine-main-content"
				tabIndex={-1}
				className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 outline-none sm:px-6 sm:py-8">
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink
								href="/"
								onClick={(e) => {
									e.preventDefault();
									onBackHome();
								}}>
								Home
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>Examination Routine</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-1">
						<h1 className="font-heading text-2xl font-semibold tracking-tight">
							Examination Routine
						</h1>
						<p className="text-sm text-muted-foreground">
							Published examination schedules, shifts, and semester timetables.
						</p>
					</div>
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<IconCalendar className="size-4" aria-hidden />
						<span>{EXAM_ROUTINES.length} published routine</span>
					</div>
				</section>

				<div className="relative">
					<IconSearch
						className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden
					/>
					<Input
						type="search"
						placeholder="Search routine by programme, semester, or session…"
						aria-label="Search examination routines"
						className="h-9 ps-9 pe-9 text-sm"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
					{query ? (
						<button
							type="button"
							aria-label="Clear search"
							onClick={() => setQuery("")}
							className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground">
							<IconX className="size-3.5" aria-hidden />
						</button>
					) : null}
				</div>

				<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
					<CardHeader className="py-3.5">
						<CardTitle className="text-sm font-semibold">
							Published Routines
						</CardTitle>
					</CardHeader>
					<Separator />
					<CardContent className="px-0">
						{filteredRoutines.length === 0 ? (
							<div className="space-y-3 py-10 text-center">
								<p className="text-sm text-muted-foreground">
									No examination routines match your search.
								</p>
								<Button
									type="button"
									variant="outline"
									size="sm"
									onClick={() => setQuery("")}>
									Reset search
								</Button>
							</div>
						) : (
							<ul className="divide-y">
								{filteredRoutines.map((item) => (
									<li
										key={item.id}
										className="transition-colors even:bg-muted/25 hover:bg-muted/45">
										<a
											href={item.url}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
											<div className="flex min-w-0 items-center gap-3">
												<IconFileText
													className="size-4 shrink-0 text-muted-foreground"
													aria-hidden
												/>
												<span className="font-medium text-foreground">
													{item.title}
												</span>
											</div>
											<div className="flex shrink-0 items-center gap-2">
												{item.isNew ? (
													<Badge
														variant="default"
														className="h-5 px-1.5 text-[10px]">
														New
													</Badge>
												) : null}
												<Badge
													variant="secondary"
													className="h-5 px-2 text-[11px] font-normal">
													{item.programme}
												</Badge>
												<span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">
													{item.session}
												</span>
												<IconExternalLink
													className="size-3.5 text-muted-foreground"
													aria-hidden
												/>
											</div>
										</a>
									</li>
								))}
							</ul>
						)}
					</CardContent>
				</Card>
			</main>

			<footer className="mt-auto border-t bg-muted/20">
				<div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
					<p>
						© 2026 Maulana Abul Kalam Azad University of Technology, West Bengal.
						All rights reserved.
					</p>
					<p>
						Revamped sample interface — not the official university website.
					</p>
				</div>
			</footer>
		</div>
	);
}
