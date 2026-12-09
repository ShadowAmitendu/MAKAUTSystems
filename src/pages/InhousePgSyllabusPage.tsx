import { useState } from "react";
import {
	IconArrowDown,
	IconArrowUp,
	IconArrowsSort,
	IconCheck,
	IconChevronDown,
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
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import {
	INHOUSE_PG_PROGRAMS,
	toInhousePgPdfUrl,
} from "@/data/inhouse-pg-syllabus";

type InhousePgSortKey =
	| "slNo"
	| "name"
	| "code"
	| "session"
	| "status"
	| "updated";
type SortDir = "asc" | "desc";
type DegreeFilter =
	| "All"
	| "M.Tech"
	| "M.Sc"
	| "M.Pharm"
	| "MBA"
	| "MCA"
	| "LL.M"
	| "PG Diploma"
	| "Certificate";

function parseDmyDate(dmy: string): number {
	const [d, m, y] = dmy.split(/[.-]/).map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

function getInhousePgStream(name: string): Exclude<DegreeFilter, "All"> {
	if (/^M\.?\s*Tech/i.test(name)) return "M.Tech";
	if (/^M\.?\s*Sc/i.test(name)) return "M.Sc";
	if (/^M\.?\s*Pharm/i.test(name)) return "M.Pharm";
	if (/^MBA\b/i.test(name)) return "MBA";
	if (name === "MCA") return "MCA";
	if (/^LL\.?M/i.test(name)) return "LL.M";
	if (name.startsWith("PG Diploma")) return "PG Diploma";
	return "Certificate";
}

interface InhousePgSyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function InhousePgSyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: InhousePgSyllabusPageProps) {
	const [progQuery, setProgQuery] = useState("");
	const [progDegree, setProgDegree] = useState<DegreeFilter>("All");
	const [statusFilter, setStatusFilter] = useState<"All" | "FINAL">("All");
	const [sortKey, setSortKey] = useState<InhousePgSortKey>("slNo");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: InhousePgSortKey, dir: SortDir) => {
		setSortKey(key);
		setSortDir(dir);
	};

	const resetAll = () => {
		setProgQuery("");
		setProgDegree("All");
		setStatusFilter("All");
		applySort("slNo", "asc");
	};

	const normalizedQuery = progQuery.trim().toLowerCase();
	const filteredPrograms = INHOUSE_PG_PROGRAMS.filter((prog) => {
		if (progDegree !== "All" && getInhousePgStream(prog.name) !== progDegree) {
			return false;
		}
		if (statusFilter === "FINAL" && prog.status !== "FINAL") return false;
		if (
			normalizedQuery &&
			!`${prog.name} ${prog.code} ${prog.session}`
				.toLowerCase()
				.includes(normalizedQuery)
		) {
			return false;
		}
		return true;
	}).sort((a, b) => {
		let cmp = 0;
		switch (sortKey) {
			case "slNo":
				cmp = a.slNo - b.slNo;
				break;
			case "name":
				cmp = a.name.localeCompare(b.name);
				break;
			case "code":
				cmp = a.code.localeCompare(b.code, undefined, { numeric: true });
				break;
			case "session":
				cmp = a.session.localeCompare(b.session);
				break;
			case "status":
				cmp = a.status.localeCompare(b.status);
				break;
			case "updated":
				cmp = parseDmyDate(a.lastUpdate) - parseDmyDate(b.lastUpdate);
				break;
		}
		return sortDir === "asc" ? cmp : -cmp;
	});

	const degreeGroups = [
		{
			id: "M.Tech",
			title: "M.Tech Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "M.Tech",
			),
		},
		{
			id: "M.Sc",
			title: "M.Sc Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "M.Sc",
			),
		},
		{
			id: "M.Pharm",
			title: "M.Pharm Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "M.Pharm",
			),
		},
		{
			id: "MBA",
			title: "MBA Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "MBA",
			),
		},
		{
			id: "MCA",
			title: "MCA Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "MCA",
			),
		},
		{
			id: "LL.M",
			title: "LL.M Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "LL.M",
			),
		},
		{
			id: "PG Diploma",
			title: "PG Diploma Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "PG Diploma",
			),
		},
		{
			id: "Certificate",
			title: "Certificate Programmes",
			programs: filteredPrograms.filter(
				(p) => getInhousePgStream(p.name) === "Certificate",
			),
		},
	].filter((group) => group.programs.length > 0);

	const hasActiveFilter =
		progQuery ||
		progDegree !== "All" ||
		statusFilter !== "All" ||
		sortKey !== "slNo" ||
		sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#inhouse-pg-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Inhouse PG Syllabus"
			/>

			<main
				id="inhouse-pg-main-content"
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
							<BreadcrumbLink
								href="/syllabus"
								onClick={(e) => {
									e.preventDefault();
									onBackSyllabus();
								}}>
								Syllabus
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>Inhouse PG Courses</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div>
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						MAKAUT, WB Inhouse PG Syllabus &amp; Course Curriculum
					</h1>
				</div>

				<div className="flex items-center gap-2">
					<div className="relative flex-1">
						<IconSearch
							className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden
						/>
						<Input
							type="search"
							placeholder="Search programme name, code, or session (e.g. M.Tech, M.Sc, MBA, 612)…"
							aria-label="Search Inhouse PG programmes"
							className="h-9 ps-9 pe-9 text-sm"
							value={progQuery}
							onChange={(e) => setProgQuery(e.target.value)}
						/>
						{progQuery ? (
							<button
								type="button"
								aria-label="Clear programme search"
								onClick={() => setProgQuery("")}
								className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground">
								<IconX className="size-3.5" aria-hidden />
							</button>
						) : null}
					</div>
					{hasActiveFilter ? (
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={resetAll}>
							Reset
						</Button>
					) : null}
				</div>

				{degreeGroups.length === 0 ? (
					<Card size="sm">
						<CardContent className="flex flex-col items-center justify-center gap-3 py-10 text-center">
							<p className="text-sm text-muted-foreground">
								No Inhouse PG programmes match your current search or filter
								options.
							</p>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={resetAll}>
								Reset filters
							</Button>
						</CardContent>
					</Card>
				) : (
					<div className="space-y-5">
						{degreeGroups.map((group) => {
							const hasStructureCol = group.programs.some((p) =>
								Boolean(p.structureUrl),
							);
							const activeSemIndices = [0, 1, 2, 3].filter((idx) =>
								group.programs.some((p) => Boolean(p.semesters[idx])),
							);
							const hasAllSemCol = group.programs.some((p) =>
								Boolean(p.allSemUrl),
							);
							const hasMoocsCol = group.programs.some((p) =>
								Boolean(p.moocsUrl),
							);
							const hasStatusCol = group.programs.some((p) =>
								Boolean(p.status),
							);

							return (
								<Card
									key={group.id}
									size="sm"
									className="gap-0 overflow-clip py-0 [--card-spacing:--spacing(5)]">
									<Collapsible defaultOpen className="group/collapsible">
										<CollapsibleTrigger
											render={
												<button
													type="button"
													className="sticky top-[66px] z-10 flex w-full items-center justify-between gap-3 rounded-t-lg bg-card px-5 py-3.5 text-left transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
												/>
											}>
											<CardTitle className="text-sm font-semibold">
												{group.title}
											</CardTitle>
											<IconChevronDown
												className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-open/collapsible:rotate-180 motion-reduce:transition-none"
												aria-hidden
											/>
										</CollapsibleTrigger>
										<CollapsibleContent className="overflow-clip">
											<Separator />
											<CardContent className="px-0">
										<div className="w-full">
											<table className="w-full text-left text-xs">
												<thead className="sticky top-[114px] z-10 border-b bg-muted/95 text-[11px] uppercase text-muted-foreground backdrop-blur-sm">
													<tr>
														<th
															aria-sort={
																sortKey === "name"
																	? sortDir === "asc"
																		? "ascending"
																		: "descending"
																	: "none"
															}
															className="py-2 pl-4 pr-2 font-medium">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 text-left uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																			<span>Programme</span>
																			{progDegree !== "All" ? (
																				<span className="size-1.5 rounded-full bg-primary" />
																			) : null}
																			<IconChevronDown
																				className="size-3.5 opacity-60"
																				aria-hidden
																			/>
																		</button>
																	}
																/>
																<DropdownMenuContent align="start" className="w-52">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>Sort</DropdownMenuLabel>
																		<DropdownMenuItem
																			onClick={() => applySort("name", "asc")}>
																			<IconArrowUp
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>A to Z</span>
																		</DropdownMenuItem>
																		<DropdownMenuItem
																			onClick={() => applySort("name", "desc")}>
																			<IconArrowDown
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Z to A</span>
																		</DropdownMenuItem>
																		<DropdownMenuItem
																			onClick={() => applySort("slNo", "asc")}>
																			<IconArrowsSort
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Default order</span>
																		</DropdownMenuItem>
																	</DropdownMenuGroup>
																	<DropdownMenuSeparator />
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>
																			Degree group
																		</DropdownMenuLabel>
																		{(
																			[
																				["All", "All programmes"],
																				["M.Tech", "M.Tech"],
																				["M.Sc", "M.Sc"],
																				["M.Pharm", "M.Pharm"],
																				["MBA", "MBA"],
																				["MCA", "MCA"],
																				["LL.M", "LL.M"],
																				["PG Diploma", "PG Diploma"],
																				["Certificate", "Certificate"],
																			] as const
																		).map(([val, label]) => (
																			<DropdownMenuItem
																				key={val}
																				onClick={() => setProgDegree(val)}>
																				<IconCheck
																					className={`size-3.5 ${progDegree === val ? "opacity-100" : "opacity-0"}`}
																					aria-hidden
																				/>
																				<span>{label}</span>
																			</DropdownMenuItem>
																		))}
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
														</th>
														<th
															aria-sort={
																sortKey === "code"
																	? sortDir === "asc"
																		? "ascending"
																		: "descending"
																	: "none"
															}
															className="px-2 py-2 text-center font-medium">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																			<span>Code</span>
																			<IconChevronDown
																				className="size-3.5 opacity-60"
																				aria-hidden
																			/>
																		</button>
																	}
																/>
																<DropdownMenuContent align="start" className="w-40">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>Sort</DropdownMenuLabel>
																		<DropdownMenuItem
																			onClick={() => applySort("code", "asc")}>
																			<IconArrowUp
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Ascending</span>
																		</DropdownMenuItem>
																		<DropdownMenuItem
																			onClick={() => applySort("code", "desc")}>
																			<IconArrowDown
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Descending</span>
																		</DropdownMenuItem>
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
														</th>
														<th
															aria-sort={
																sortKey === "session"
																	? sortDir === "asc"
																		? "ascending"
																		: "descending"
																	: "none"
															}
															className="px-2 py-2 text-center font-medium whitespace-nowrap">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																			<span>Session</span>
																			<IconChevronDown
																				className="size-3.5 opacity-60"
																				aria-hidden
																			/>
																		</button>
																	}
																/>
																<DropdownMenuContent align="start" className="w-44">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>Sort</DropdownMenuLabel>
																		<DropdownMenuItem
																			onClick={() =>
																				applySort("session", "desc")
																			}>
																			<IconArrowDown
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Newest session</span>
																		</DropdownMenuItem>
																		<DropdownMenuItem
																			onClick={() =>
																				applySort("session", "asc")
																			}>
																			<IconArrowUp
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Oldest session</span>
																		</DropdownMenuItem>
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
														</th>
														{hasStructureCol ? (
															<th className="px-3 py-2 text-center font-medium whitespace-nowrap">
																Structure
															</th>
														) : null}
														{activeSemIndices.map((idx) => (
															<th
																key={idx}
																title={`Semester ${idx + 1}`}
																aria-label={`Semester ${idx + 1}`}
																className="px-1 py-2 text-center font-mono font-medium whitespace-nowrap">
																S{idx + 1}
															</th>
														))}
														{hasAllSemCol ? (
															<th className="px-2 py-2 text-center font-medium whitespace-nowrap">
																All Sem
															</th>
														) : null}
														{hasMoocsCol ? (
															<th className="px-2 py-2 text-center font-medium whitespace-nowrap">
																MOOCs
															</th>
														) : null}
														{hasStatusCol ? (
															<th
																aria-sort={
																	sortKey === "status"
																		? sortDir === "asc"
																			? "ascending"
																			: "descending"
																		: "none"
																}
																className="px-2 py-2 text-center font-medium">
																<DropdownMenu>
																	<DropdownMenuTrigger
																		render={
																			<button
																				type="button"
																				className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																				<span>Status</span>
																				{statusFilter !== "All" ? (
																					<span className="size-1.5 rounded-full bg-primary" />
																				) : null}
																				<IconChevronDown
																					className="size-3.5 opacity-60"
																					aria-hidden
																				/>
																			</button>
																		}
																	/>
																	<DropdownMenuContent align="end" className="w-36">
																		<DropdownMenuGroup>
																			<DropdownMenuLabel>
																				Filter
																			</DropdownMenuLabel>
																			{(["All", "FINAL"] as const).map(
																				(val) => (
																					<DropdownMenuItem
																						key={val}
																						onClick={() =>
																							setStatusFilter(val)
																						}>
																						<IconCheck
																							className={`size-3.5 ${statusFilter === val ? "opacity-100" : "opacity-0"}`}
																							aria-hidden
																						/>
																						<span>{val}</span>
																					</DropdownMenuItem>
																				),
																			)}
																		</DropdownMenuGroup>
																	</DropdownMenuContent>
																</DropdownMenu>
															</th>
														) : null}
														<th
															aria-sort={
																sortKey === "updated"
																	? sortDir === "asc"
																		? "ascending"
																		: "descending"
																	: "none"
															}
															className="px-3 py-2 text-right font-medium whitespace-nowrap">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																			<span>Updated</span>
																			<IconChevronDown
																				className="size-3.5 opacity-60"
																				aria-hidden
																			/>
																		</button>
																	}
																/>
																<DropdownMenuContent align="end" className="w-40">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>Sort</DropdownMenuLabel>
																		<DropdownMenuItem
																			onClick={() =>
																				applySort("updated", "desc")
																			}>
																			<IconArrowDown
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Newest first</span>
																		</DropdownMenuItem>
																		<DropdownMenuItem
																			onClick={() =>
																				applySort("updated", "asc")
																			}>
																			<IconArrowUp
																				className="size-3.5"
																				aria-hidden
																			/>
																			<span>Oldest first</span>
																		</DropdownMenuItem>
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
														</th>
													</tr>
												</thead>
												<tbody className="divide-y">
													{group.programs.map((prog) => (
														<tr
															key={prog.id}
															className="transition-colors even:bg-muted/25 hover:bg-muted/45">
															<td className="py-2 pl-4 pr-2 align-middle font-medium text-foreground">
																{prog.name}
															</td>
															<td className="px-3 py-2.5 text-center align-middle font-mono text-xs font-medium tabular-nums whitespace-nowrap">
																{prog.code || (
																	<span className="text-muted-foreground/50">
																		—
																	</span>
																)}
															</td>
															<td className="px-3 py-2.5 text-center align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
																{prog.session || (
																	<span className="text-muted-foreground/50">
																		—
																	</span>
																)}
															</td>
															{hasStructureCol ? (
																<td className="px-3 py-2.5 text-center align-middle">
																	{prog.structureUrl ? (
																		<Button
																			variant="outline"
																			size="xs"
																			render={
																				<a
																					href={toInhousePgPdfUrl(
																						prog.structureUrl,
																					)}
																					target="_blank"
																					rel="noopener noreferrer"
																				/>
																			}>
																			<span>View</span>
																		</Button>
																	) : (
																		<span className="text-xs text-muted-foreground/50">
																			—
																		</span>
																	)}
																</td>
															) : null}
															{activeSemIndices.map((idx) => {
																const path = prog.semesters[idx];
																return (
																	<td
																		key={idx}
																		className="px-1 py-2 text-center align-middle">
																		{path ? (
																			<Tooltip>
																				<TooltipTrigger
																					render={
																						<a
																							href={toInhousePgPdfUrl(path)}
																							target="_blank"
																							rel="noopener noreferrer"
																							className="inline-flex h-6 items-center rounded-sm border border-border bg-muted/40 px-1.5 text-[11px] font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																							View
																						</a>
																					}
																				/>
																				<TooltipContent>
																					Open Semester {idx + 1} syllabus PDF
																				</TooltipContent>
																			</Tooltip>
																		) : (
																			<span className="text-xs text-muted-foreground/45">
																				—
																			</span>
																		)}
																	</td>
																);
															})}
															{hasAllSemCol ? (
																<td className="px-2 py-2.5 text-center align-middle">
																	{prog.allSemUrl ? (
																		<Tooltip>
																			<TooltipTrigger
																				render={
																					<a
																						href={toInhousePgPdfUrl(
																							prog.allSemUrl,
																						)}
																						target="_blank"
																						rel="noopener noreferrer"
																						className="inline-flex h-6 items-center rounded-sm border border-border bg-muted/40 px-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																						View
																					</a>
																				}
																			/>
																			<TooltipContent>
																				Open combined All Semesters syllabus PDF
																			</TooltipContent>
																		</Tooltip>
																	) : (
																		<span className="text-xs text-muted-foreground/45">
																			—
																		</span>
																	)}
																</td>
															) : null}
															{hasMoocsCol ? (
																<td className="px-2 py-2.5 text-center align-middle">
																	{prog.moocsUrl ? (
																		<Button
																			variant="outline"
																			size="xs"
																			render={
																				<a
																					href={toInhousePgPdfUrl(
																						prog.moocsUrl,
																					)}
																					target="_blank"
																					rel="noopener noreferrer"
																				/>
																			}>
																			<span>View</span>
																		</Button>
																	) : (
																		<span className="text-xs text-muted-foreground/45">
																			—
																		</span>
																	)}
																</td>
															) : null}
															{hasStatusCol ? (
																<td className="px-3 py-2.5 text-center align-middle">
																	{prog.status ? (
																		<Badge
																			variant="default"
																			className="text-[10px]">
																			{prog.status}
																		</Badge>
																	) : (
																		<span className="text-xs text-muted-foreground/50">
																			—
																		</span>
																	)}
																</td>
															) : null}
															<td className="px-4 py-2.5 text-right align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
																{prog.lastUpdate || (
																	<span className="text-muted-foreground/50">
																		—
																	</span>
																)}
															</td>
														</tr>
													))}
												</tbody>
											</table>
										</div>
											</CardContent>
										</CollapsibleContent>
									</Collapsible>
								</Card>
							);
						})}
					</div>
				)}
			</main>

			<footer className="mt-auto border-t bg-muted/20">
				<div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
					<p>
						© 2026 Maulana Abul Kalam Azad University of Technology . All rights
						reserved.
					</p>
					<a
						href="/syllabus"
						onClick={(e) => {
							e.preventDefault();
							onBackSyllabus();
						}}
						className="shrink-0 transition-colors hover:text-foreground">
						Back to syllabus
					</a>
				</div>
			</footer>
		</div>
	);
}
