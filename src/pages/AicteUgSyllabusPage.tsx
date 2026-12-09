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
import { AICTE_UG_PROGRAMS, toAicteUgPdfUrl } from "@/data/aicte-ug-syllabus";

type AicteUgSortKey =
	| "slNo"
	| "name"
	| "code"
	| "session"
	| "status"
	| "updated";
type SortDir = "asc" | "desc";
type DegreeFilter =
	| "All"
	| "B.Tech"
	| "B.Arch"
	| "B.Pharm"
	| "BHMCT"
	| "BBA"
	| "BCA";
type StatusFilter = "All" | "FINAL" | "OBE Draft";

function getAicteUgStream(name: string): Exclude<DegreeFilter, "All"> {
	if (name.startsWith("B.Tech")) return "B.Tech";
	if (name.includes("Architecture")) return "B.Arch";
	if (name.includes("Pharmacy")) return "B.Pharm";
	if (name.includes("Hotel Management")) return "BHMCT";
	if (name.includes("Business Administration")) return "BBA";
	return "BCA";
}

function parseDmyDate(dmy: string): number {
	const [d, m, y] = dmy.split(/[.-]/).map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

interface AicteUgSyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function AicteUgSyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: AicteUgSyllabusPageProps) {
	const [progQuery, setProgQuery] = useState("");
	const [progDegree, setProgDegree] = useState<DegreeFilter>("All");
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
	const [sortKey, setSortKey] = useState<AicteUgSortKey>("slNo");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: AicteUgSortKey, dir: SortDir) => {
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
	const filteredPrograms = AICTE_UG_PROGRAMS.filter((prog) => {
		if (progDegree !== "All" && getAicteUgStream(prog.name) !== progDegree) {
			return false;
		}
		if (statusFilter === "FINAL" && prog.status !== "FINAL") return false;
		if (statusFilter === "OBE Draft" && !prog.status.includes("Draft")) {
			return false;
		}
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
				cmp = Number(a.code) - Number(b.code);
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
			id: "B.Tech",
			title: "B.Tech Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "B.Tech",
			),
		},
		{
			id: "B.Arch",
			title: "B.Arch Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "B.Arch",
			),
		},
		{
			id: "B.Pharm",
			title: "B.Pharm Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "B.Pharm",
			),
		},
		{
			id: "BHMCT",
			title: "BHMCT Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "BHMCT",
			),
		},
		{
			id: "BBA",
			title: "BBA Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "BBA",
			),
		},
		{
			id: "BCA",
			title: "BCA Programmes",
			programs: filteredPrograms.filter(
				(p) => getAicteUgStream(p.name) === "BCA",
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
				href="#aicte-ug-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="AICTE UG Syllabus"
			/>

			<main
				id="aicte-ug-main-content"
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
							<BreadcrumbPage>AICTE UG Courses</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div>
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						AICTE UG Syllabus &amp; Course Curriculum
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
							placeholder="Search programme name, code, or session (e.g. CSE, 001, B.Pharm, 2018-2019)…"
							aria-label="Search AICTE UG programmes"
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
								No programmes match your current search or filter options.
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
							const hasStructureCol = group.programs.some(
								(p) => p.structureDocs && p.structureDocs.length > 0,
							);
							const activeSemIndices = [0, 1, 2, 3, 4, 5, 6, 7].filter((idx) =>
								group.programs.some((p) => Boolean(p.semesters[idx])),
							);
							const hasAllSemCol = group.programs.some((p) =>
								Boolean(p.allSemUrl),
							);
							const hasMoocsCol = group.programs.some((p) => Boolean(p.moocs));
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
																				["B.Tech", "B.Tech"],
																				["B.Arch", "B.Arch"],
																				["B.Pharm", "B.Pharm"],
																				["BHMCT", "BHMCT"],
																				["BBA", "BBA"],
																				["BCA", "BCA"],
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
															<th className="px-3 py-2 text-center font-medium whitespace-nowrap">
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
																	<DropdownMenuContent align="end" className="w-40">
																		<DropdownMenuGroup>
																			<DropdownMenuLabel>
																				Filter
																			</DropdownMenuLabel>
																			{(
																				["All", "FINAL", "OBE Draft"] as const
																			).map((val) => (
																				<DropdownMenuItem
																					key={val}
																					onClick={() => setStatusFilter(val)}>
																					<IconCheck
																						className={`size-3.5 ${statusFilter === val ? "opacity-100" : "opacity-0"}`}
																						aria-hidden
																					/>
																					<span>{val}</span>
																				</DropdownMenuItem>
																			))}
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
																{prog.code}
															</td>
															<td className="px-3 py-2.5 text-center align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
																{prog.session}
															</td>
															{hasStructureCol ? (
																<td className="px-3 py-2.5 text-center align-middle">
																	{prog.structureDocs &&
																	prog.structureDocs.length > 0 ? (
																		<div className="flex flex-wrap items-center justify-center gap-1.5">
																			{prog.structureDocs.map((doc) => (
																				<Button
																					key={doc.label}
																					variant="outline"
																					size="xs"
																					render={
																						<a
																							href={toAicteUgPdfUrl(doc.url)}
																							target="_blank"
																							rel="noopener noreferrer"
																						/>
																					}>
																					<span>{doc.label}</span>
																				</Button>
																			))}
																		</div>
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
																							href={toAicteUgPdfUrl(path)}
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
																						href={toAicteUgPdfUrl(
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
																<td className="px-3 py-2.5 text-center align-middle whitespace-nowrap">
																	{prog.moocs ? (
																		<div className="flex flex-wrap items-center justify-center gap-1.5">
																			{prog.moocs.firstYearUrl ? (
																				<Button
																					variant="outline"
																					size="xs"
																					render={
																						<a
																							href={toAicteUgPdfUrl(
																								prog.moocs.firstYearUrl,
																							)}
																							target="_blank"
																							rel="noopener noreferrer"
																						/>
																					}>
																					<span>1st Yr</span>
																				</Button>
																			) : null}
																			{prog.moocs.restUrl ? (
																				<Button
																					variant="outline"
																					size="xs"
																					render={
																						<a
																							href={toAicteUgPdfUrl(
																								prog.moocs.restUrl,
																							)}
																							target="_blank"
																							rel="noopener noreferrer"
																						/>
																					}>
																					<span>Rest</span>
																				</Button>
																			) : null}
																			{prog.moocs.generalUrl ? (
																				<Button
																					variant="outline"
																					size="xs"
																					render={
																						<a
																							href={toAicteUgPdfUrl(
																								prog.moocs.generalUrl,
																							)}
																							target="_blank"
																							rel="noopener noreferrer"
																						/>
																					}>
																					<span>View</span>
																				</Button>
																			) : null}
																		</div>
																	) : (
																		<span className="text-xs text-muted-foreground/50">
																			—
																		</span>
																	)}
																</td>
															) : null}
															{hasStatusCol ? (
																<td className="px-3 py-2.5 text-center align-middle whitespace-nowrap">
																	{prog.status ? (
																		<Badge
																			variant={
																				prog.status === "FINAL"
																					? "default"
																					: "secondary"
																			}
																			className="text-[10px]">
																			{prog.status ===
																			"OBE featured Draft Syllabus"
																				? "OBE Draft"
																				: prog.status}
																		</Badge>
																	) : (
																		<span className="text-xs text-muted-foreground/50">
																			—
																		</span>
																	)}
																</td>
															) : null}
															<td className="px-4 py-2.5 text-right align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
																{prog.lastUpdate}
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
