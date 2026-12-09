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
	NON_AICTE_PG_PROGRAMS,
	toNonAictePgPdfUrl,
} from "@/data/non-aicte-pg-syllabus";

type NonAictePgSortKey = "slNo" | "name" | "code" | "session" | "updated";
type SortDir = "asc" | "desc";
type DegreeFilter =
	| "All"
	| "M.Sc"
	| "MHMCT"
	| "MHA"
	| "MMS"
	| "MMA"
	| "M.Optom"
	| "MPH"
	| "MTTM"
	| "MND"
	| "MMLS"
	| "MMRIT"
	| "PG Diploma"
	| "M.Phil";

function parseDmyDate(dmy: string): number {
	const [d, m, y] = dmy.split(/[.-]/).map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

function getNonAictePgStream(name: string): Exclude<DegreeFilter, "All"> {
	if (/^M\.?\s*Sc/i.test(name)) return "M.Sc";
	if (/^MHMCT\b/i.test(name)) return "MHMCT";
	if (name.includes("Hospital Administration")) return "MHA";
	if (name.includes("Pharmaceutical Management")) return "MMS";
	if (name.includes("Management Administration")) return "MMA";
	if (name.includes("Optometry")) return "M.Optom";
	if (name.includes("Public Health")) return "MPH";
	if (name.includes("Tourism and Travel")) return "MTTM";
	if (name.includes("Nutrition and Dietetics")) return "MND";
	if (name.includes("Medical Laboratory")) return "MMLS";
	if (name.includes("Medical Radiology")) return "MMRIT";
	if (name.startsWith("Post Graduate Diploma")) return "PG Diploma";
	return "M.Phil";
}

interface NonAictePgSyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function NonAictePgSyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: NonAictePgSyllabusPageProps) {
	const [progQuery, setProgQuery] = useState("");
	const [progDegree, setProgDegree] = useState<DegreeFilter>("All");
	const [sortKey, setSortKey] = useState<NonAictePgSortKey>("slNo");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: NonAictePgSortKey, dir: SortDir) => {
		setSortKey(key);
		setSortDir(dir);
	};

	const resetAll = () => {
		setProgQuery("");
		setProgDegree("All");
		applySort("slNo", "asc");
	};

	const normalizedQuery = progQuery.trim().toLowerCase();
	const filteredPrograms = NON_AICTE_PG_PROGRAMS.filter((prog) => {
		if (progDegree !== "All" && getNonAictePgStream(prog.name) !== progDegree) {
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
			case "updated":
				cmp = parseDmyDate(a.lastUpdate) - parseDmyDate(b.lastUpdate);
				break;
		}
		return sortDir === "asc" ? cmp : -cmp;
	});

	const degreeGroups = [
		{
			id: "M.Sc",
			title: "M.Sc Programmes",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "M.Sc",
			),
		},
		{
			id: "MHMCT",
			title: "MHMCT Programmes",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MHMCT",
			),
		},
		{
			id: "MHA",
			title: "Master of Hospital Administration",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MHA",
			),
		},
		{
			id: "MMS",
			title: "Master of Management Studies",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MMS",
			),
		},
		{
			id: "MMA",
			title: "Master of Management Administration",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MMA",
			),
		},
		{
			id: "M.Optom",
			title: "Master of Optometry",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "M.Optom",
			),
		},
		{
			id: "MPH",
			title: "Master of Public Health",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MPH",
			),
		},
		{
			id: "MTTM",
			title: "Master of Tourism and Travel Management",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MTTM",
			),
		},
		{
			id: "MND",
			title: "Masters in Nutrition and Dietetics",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MND",
			),
		},
		{
			id: "MMLS",
			title: "Master of Medical Laboratory Science",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MMLS",
			),
		},
		{
			id: "MMRIT",
			title: "Master in Medical Radiology & Imaging Technology",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "MMRIT",
			),
		},
		{
			id: "PG Diploma",
			title: "PG Diploma Programmes",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "PG Diploma",
			),
		},
		{
			id: "M.Phil",
			title: "M.Phil Programmes",
			programs: filteredPrograms.filter(
				(p) => getNonAictePgStream(p.name) === "M.Phil",
			),
		},
	].filter((group) => group.programs.length > 0);

	const hasActiveFilter =
		progQuery || progDegree !== "All" || sortKey !== "slNo" || sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#non-aicte-pg-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Non-AICTE PG Syllabus"
			/>

			<main
				id="non-aicte-pg-main-content"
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
							<BreadcrumbPage>Non-AICTE PG Courses</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div>
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						Non-AICTE PG Syllabus &amp; Course Curriculum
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
							placeholder="Search programme name, code, or session (e.g. M.Sc, Data Science, 991)…"
							aria-label="Search Non-AICTE PG programmes"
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
								No Non-AICTE PG programmes match your current search or filter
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
							const hasMoocsCol = group.programs.some(
								(p) => p.moocsDocs && p.moocsDocs.length > 0,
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
																				["M.Sc", "M.Sc"],
																				["MHMCT", "MHMCT"],
																				["MHA", "Hospital Admin"],
																				["MMS", "Mgmt Studies"],
																				["MMA", "Mgmt Admin"],
																				["M.Optom", "Optometry"],
																				["MPH", "Public Health"],
																				["MTTM", "Tourism & Travel"],
																				["MND", "Nutrition & Dietetics"],
																				["MMLS", "Medical Lab Science"],
																				["MMRIT", "Radiology & Imaging"],
																				["PG Diploma", "PG Diploma"],
																				["M.Phil", "M.Phil"],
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
																					href={toNonAictePgPdfUrl(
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
																							href={toNonAictePgPdfUrl(path)}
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
																						href={toNonAictePgPdfUrl(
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
																	{prog.moocsDocs &&
																	prog.moocsDocs.length > 0 ? (
																		<div className="flex flex-wrap items-center justify-center gap-1.5">
																			{prog.moocsDocs.map((doc) => (
																				<Button
																					key={doc.label}
																					variant="outline"
																					size="xs"
																					render={
																						<a
																							href={toNonAictePgPdfUrl(doc.url)}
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
