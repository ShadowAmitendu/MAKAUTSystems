import { useState } from "react";
import {
	IconArrowDown,
	IconArrowUp,
	IconChevronDown,
	IconExternalLink,
	IconSearch,
	IconSelector,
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
import {
	Card,
	CardContent,
	CardTitle,
} from "@/components/ui/card";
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
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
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
	NON_AICTE_4YR_PROGRAMS,
	SHARED_NON_AICTE_DOCS,
	toSyllabusPdfUrl,
} from "@/data/non-aicte-4yr-syllabus";

type ProgSortKey = "slNo" | "name" | "code" | "status" | "updated";
type SortDir = "asc" | "desc";
type DocsFilter = "All" | "structure" | "curriculum";
type SemFilter = "All" | "uploaded" | "full8";

function parseDmyDate(raw: string): number {
	const [d, m, y] = raw.split(".").map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

function formatProgramName(name: string, groupId: string): string {
	if (groupId === "BBA") {
		const trimmed = name
			.replace(/^Bachelor\s+(?:in|of)\s+Business\s+Administration\s*/i, "")
			.replace(/^in\s+/i, "")
			.replace(/^\((.*)\)$/, "$1")
			.trim();
		return trimmed || "General";
	}
	if (groupId === "B.Sc") {
		const trimmed = name
			.replace(/^(?:Bachelor\s+of\s+Science|B\.?\s*Sc\.?)\s*/i, "")
			.replace(/^in\s+/i, "")
			.replace(/^\((.*)\)$/, "$1")
			.trim();
		return trimmed || "General";
	}
	return name;
}

interface NonAicte4YrSyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function NonAicte4YrSyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: NonAicte4YrSyllabusPageProps) {
	const [progQuery, setProgQuery] = useState("");
	const [progStatus, setProgStatus] = useState<"All" | "FINAL" | "DRAFT">(
		"All",
	);
	const [progDegree, setProgDegree] = useState<
		"All" | "B.Sc" | "BBA" | "BCA" | "BTTM"
	>("All");
	const [docsFilter, setDocsFilter] = useState<DocsFilter>("All");
	const [semFilter, setSemFilter] = useState<SemFilter>("All");
	const [sortKey, setSortKey] = useState<ProgSortKey>("slNo");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: ProgSortKey, dir: SortDir) => {
		setSortKey(key);
		setSortDir(dir);
	};

	const toggleSort = (key: ProgSortKey) => {
		if (sortKey === key) {
			setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
		} else {
			setSortKey(key);
			setSortDir(key === "updated" ? "desc" : "asc");
		}
	};

	const resetAll = () => {
		setProgQuery("");
		setProgStatus("All");
		setProgDegree("All");
		setDocsFilter("All");
		setSemFilter("All");
		applySort("slNo", "asc");
	};

	const normalizedProgQuery = progQuery.trim().toLowerCase();
	const filteredPrograms = NON_AICTE_4YR_PROGRAMS.filter((prog) => {
		if (progStatus !== "All" && prog.status !== progStatus) return false;
		if (progDegree === "B.Sc" && !prog.name.includes("Science")) return false;
		if (progDegree === "BBA" && !prog.name.includes("Business Administration"))
			return false;
		if (
			progDegree === "BCA" &&
			!prog.name.includes("Computer Application")
		) {
			return false;
		}
		if (
			progDegree === "BTTM" &&
			!prog.name.includes("Travel & Tourism")
		) {
			return false;
		}
		if (docsFilter === "structure" && !prog.structureUrl) return false;
		if (docsFilter === "curriculum" && !prog.curriculumUrl) return false;
		if (
			semFilter === "uploaded" &&
			!prog.allSemUrl &&
			!prog.semesters.some(Boolean)
		) {
			return false;
		}
		if (semFilter === "full8" && !prog.semesters.every(Boolean)) return false;
		if (
			normalizedProgQuery &&
			!`${prog.name} ${prog.code} ${prog.session}`
				.toLowerCase()
				.includes(normalizedProgQuery)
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
			id: "B.Sc",
			title: "B.Sc Programmes",
			programs: filteredPrograms
				.filter((p) => p.name.includes("Science"))
				.sort((a, b) => {
					if (sortKey !== "name") return 0;
					const cmp = formatProgramName(a.name, "B.Sc").localeCompare(
						formatProgramName(b.name, "B.Sc"),
					);
					return sortDir === "asc" ? cmp : -cmp;
				}),
		},
		{
			id: "BBA",
			title: "BBA Programmes",
			programs: filteredPrograms
				.filter((p) => p.name.includes("Business Administration"))
				.sort((a, b) => {
					if (sortKey !== "name") return 0;
					const cmp = formatProgramName(a.name, "BBA").localeCompare(
						formatProgramName(b.name, "BBA"),
					);
					return sortDir === "asc" ? cmp : -cmp;
				}),
		},
		{
			id: "BCA",
			title: "BCA Programmes",
			programs: filteredPrograms.filter((p) =>
				p.name.includes("Computer Application"),
			),
		},
		{
			id: "BTTM",
			title: "BTTM Programmes",
			programs: filteredPrograms.filter((p) =>
				p.name.includes("Travel & Tourism"),
			),
		},
	].filter((group) => group.programs.length > 0);

	const hasActiveFilter =
		progQuery ||
		progStatus !== "All" ||
		progDegree !== "All" ||
		docsFilter !== "All" ||
		semFilter !== "All" ||
		sortKey !== "slNo" ||
		sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#non-aicte-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="4-Year UG Syllabus (Non-AICTE)"
			/>

			<main
				id="non-aicte-main-content"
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
							<BreadcrumbPage>4-Year UG (Non-AICTE)</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div>
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						4-Year UG Syllabus &amp; Curriculum (Non-AICTE)
					</h1>
				</div>

				<section aria-labelledby="shared-docs-heading" className="space-y-2.5">
					<h2
						id="shared-docs-heading"
						className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Shared Framework &amp; Model Curricula
					</h2>
					<div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
						{SHARED_NON_AICTE_DOCS.map((doc) => (
							<a
								key={doc.title}
								href={doc.url}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex flex-col justify-between gap-2 rounded-lg border bg-card p-3 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
								<div className="flex items-center justify-between gap-2">
									<span className="text-[11px] font-medium text-muted-foreground">
										{doc.category}
									</span>
									<IconExternalLink
										className="size-3.5 text-muted-foreground transition-colors group-hover:text-primary"
										aria-hidden
									/>
								</div>
								<p className="text-xs font-semibold leading-snug text-foreground">
									{doc.title}
								</p>
							</a>
						))}
					</div>
				</section>

				<div className="flex items-center gap-2">
					<div className="relative flex-1">
						<IconSearch
							className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden
						/>
						<Input
							type="search"
							placeholder="Search programme name or code (e.g. BCA, 427, Cyber Security)…"
							aria-label="Search 4-year Non-AICTE programmes"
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

				{filteredPrograms.length === 0 ? (
					<Card
						size="sm"
						aria-live="polite"
						className="[--card-spacing:--spacing(5)]">
						<CardContent className="space-y-3 py-10 text-center">
							<p className="text-sm text-muted-foreground">
								No programmes match your search or filter.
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
							const hasDocsCol = group.programs.some(
								(p) => Boolean(p.structureUrl || p.curriculumUrl),
							);
							const activeSemIndices = [0, 1, 2, 3, 4, 5, 6, 7].filter(
								(idx) => group.programs.some((p) => Boolean(p.semesters[idx])),
							);
							const hasAllSemCol = group.programs.some((p) =>
								Boolean(p.allSemUrl),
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
																		className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																	/>
																}>
																<span>Programme</span>
																{sortKey === "name" ? (
																	sortDir === "asc" ? (
																		<IconArrowUp
																			className="size-3.5"
																			aria-hidden
																		/>
																	) : (
																		<IconArrowDown
																			className="size-3.5"
																			aria-hidden
																		/>
																	)
																) : (
																	<IconSelector
																		className="size-3.5 opacity-60"
																		aria-hidden
																	/>
																)}
															</DropdownMenuTrigger>
															<DropdownMenuContent
																align="start"
																className="min-w-44">
																<DropdownMenuGroup>
																	<DropdownMenuLabel>Sort</DropdownMenuLabel>
																	<DropdownMenuItem
																		onClick={() => applySort("name", "asc")}>
																		<IconArrowUp
																			className="size-3.5"
																			aria-hidden
																		/>
																		<span>A → Z</span>
																	</DropdownMenuItem>
																	<DropdownMenuItem
																		onClick={() => applySort("name", "desc")}>
																		<IconArrowDown
																			className="size-3.5"
																			aria-hidden
																		/>
																		<span>Z → A</span>
																	</DropdownMenuItem>
																</DropdownMenuGroup>
																<DropdownMenuSeparator />
																<DropdownMenuGroup>
																	<DropdownMenuLabel>Degree</DropdownMenuLabel>
																	<DropdownMenuRadioGroup
																		value={progDegree}
																		onValueChange={(val) => {
																			if (
																				val === "All" ||
																				val === "B.Sc" ||
																				val === "BBA" ||
																				val === "BCA" ||
																				val === "BTTM"
																			) {
																				setProgDegree(val);
																			}
																		}}>
																		<DropdownMenuRadioItem value="All">
																			All degrees
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="B.Sc">
																			B.Sc
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="BBA">
																			BBA
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="BCA">
																			BCA
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="BTTM">
																			BTTM
																		</DropdownMenuRadioItem>
																	</DropdownMenuRadioGroup>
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
														className="w-24 px-3 py-2 text-center font-medium">
														<button
															type="button"
															onClick={() => toggleSort("code")}
															className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
															<span>Code</span>
															{sortKey === "code" ? (
																sortDir === "asc" ? (
																	<IconArrowUp
																		className="size-3.5"
																		aria-hidden
																	/>
																) : (
																	<IconArrowDown
																		className="size-3.5"
																		aria-hidden
																	/>
																)
															) : (
																<IconSelector
																	className="size-3.5 opacity-50"
																	aria-hidden
																/>
															)}
														</button>
													</th>
													<th className="px-3 py-2 text-center font-medium whitespace-nowrap">
														Session
													</th>
													{hasDocsCol ? (
														<th className="px-3 py-2 text-center font-medium">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																		/>
																	}>
																	<span>Structure &amp; Curriculum</span>
																	<IconSelector
																		className={`size-3.5 ${docsFilter === "All" ? "opacity-50" : "text-primary"}`}
																		aria-hidden
																	/>
																</DropdownMenuTrigger>
																<DropdownMenuContent
																	align="start"
																	className="min-w-44">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>Filter</DropdownMenuLabel>
																		<DropdownMenuRadioGroup
																			value={docsFilter}
																			onValueChange={(val) => {
																				if (
																					val === "All" ||
																					val === "structure" ||
																					val === "curriculum"
																				) {
																					setDocsFilter(val);
																				}
																			}}>
																			<DropdownMenuRadioItem value="All">
																				All programmes
																			</DropdownMenuRadioItem>
																			<DropdownMenuRadioItem value="structure">
																				Has Structure PDF
																			</DropdownMenuRadioItem>
																			<DropdownMenuRadioItem value="curriculum">
																				Has Curriculum PDF
																			</DropdownMenuRadioItem>
																		</DropdownMenuRadioGroup>
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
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
														<th className="px-1.5 py-2 text-center font-medium whitespace-nowrap">
															<DropdownMenu>
																<DropdownMenuTrigger
																	render={
																		<button
																			type="button"
																			className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																		/>
																	}>
																	<span>All Sem</span>
																	<IconSelector
																		className={`size-3.5 ${semFilter === "All" ? "opacity-50" : "text-primary"}`}
																		aria-hidden
																	/>
																</DropdownMenuTrigger>
																<DropdownMenuContent
																	align="end"
																	className="min-w-48">
																	<DropdownMenuGroup>
																		<DropdownMenuLabel>
																			Semesters
																		</DropdownMenuLabel>
																		<DropdownMenuRadioGroup
																			value={semFilter}
																			onValueChange={(val) => {
																				if (
																					val === "All" ||
																					val === "uploaded" ||
																					val === "full8"
																				) {
																					setSemFilter(val);
																				}
																			}}>
																			<DropdownMenuRadioItem value="All">
																				All programmes
																			</DropdownMenuRadioItem>
																			<DropdownMenuRadioItem value="uploaded">
																				Has uploaded PDFs
																			</DropdownMenuRadioItem>
																			<DropdownMenuRadioItem value="full8">
																				All 8 semesters ready
																			</DropdownMenuRadioItem>
																		</DropdownMenuRadioGroup>
																	</DropdownMenuGroup>
																</DropdownMenuContent>
															</DropdownMenu>
														</th>
													) : null}
													<th
														aria-sort={
															sortKey === "status"
																? sortDir === "asc"
																	? "ascending"
																	: "descending"
																: "none"
														}
														className="px-3 py-2 text-center font-medium">
														<DropdownMenu>
															<DropdownMenuTrigger
																render={
																	<button
																		type="button"
																		className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																	/>
																}>
																<span>Status</span>
																{sortKey === "status" ? (
																	sortDir === "asc" ? (
																		<IconArrowUp
																			className="size-3.5"
																			aria-hidden
																		/>
																	) : (
																		<IconArrowDown
																			className="size-3.5"
																			aria-hidden
																		/>
																	)
																) : (
																	<IconSelector
																		className={`size-3.5 ${progStatus === "All" ? "opacity-50" : "text-primary"}`}
																		aria-hidden
																	/>
																)}
															</DropdownMenuTrigger>
															<DropdownMenuContent
																align="end"
																className="min-w-40">
																<DropdownMenuGroup>
																	<DropdownMenuLabel>Sort</DropdownMenuLabel>
																	<DropdownMenuItem
																		onClick={() => applySort("status", "desc")}>
																		<IconArrowDown
																			className="size-3.5"
																			aria-hidden
																		/>
																		<span>FINAL first</span>
																	</DropdownMenuItem>
																	<DropdownMenuItem
																		onClick={() => applySort("status", "asc")}>
																		<IconArrowUp
																			className="size-3.5"
																			aria-hidden
																		/>
																		<span>DRAFT first</span>
																	</DropdownMenuItem>
																</DropdownMenuGroup>
																<DropdownMenuSeparator />
																<DropdownMenuGroup>
																	<DropdownMenuLabel>Filter</DropdownMenuLabel>
																	<DropdownMenuRadioGroup
																		value={progStatus}
																		onValueChange={(val) => {
																			if (
																				val === "All" ||
																				val === "FINAL" ||
																				val === "DRAFT"
																			) {
																				setProgStatus(val);
																			}
																		}}>
																		<DropdownMenuRadioItem value="All">
																			All
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="FINAL">
																			FINAL
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="DRAFT">
																			DRAFT
																		</DropdownMenuRadioItem>
																	</DropdownMenuRadioGroup>
																</DropdownMenuGroup>
															</DropdownMenuContent>
														</DropdownMenu>
													</th>
													<th
														aria-sort={
															sortKey === "updated"
																? sortDir === "asc"
																	? "ascending"
																	: "descending"
																: "none"
														}
														className="px-3 py-2 text-right font-medium">
														<DropdownMenu>
															<DropdownMenuTrigger
																render={
																	<button
																		type="button"
																		className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																	/>
																}>
																<span>Updated</span>
																{sortKey === "updated" ? (
																	sortDir === "asc" ? (
																		<IconArrowUp
																			className="size-3.5"
																			aria-hidden
																		/>
																	) : (
																		<IconArrowDown
																			className="size-3.5"
																			aria-hidden
																		/>
																	)
																) : (
																	<IconSelector
																		className="size-3.5 opacity-50"
																		aria-hidden
																	/>
																)}
															</DropdownMenuTrigger>
															<DropdownMenuContent
																align="end"
																className="min-w-40">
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
																		onClick={() => applySort("updated", "asc")}>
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
														key={prog.code}
														className="transition-colors even:bg-muted/25 hover:bg-muted/45">
														<td className="py-2 pl-4 pr-2 align-middle font-medium text-foreground">
															{formatProgramName(prog.name, group.id)}
														</td>
														<td className="px-2 py-2 text-center align-middle font-mono text-xs font-medium tabular-nums">
															{prog.code}
														</td>
														<td className="px-2 py-2 text-center align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
															{prog.session}
														</td>
														{hasDocsCol ? (
															<td className="px-2 py-2 text-center align-middle">
																{prog.structureUrl || prog.curriculumUrl ? (
																	<div className="flex flex-wrap items-center justify-center gap-1">
																		{prog.structureUrl ? (
																			<Button
																				variant="outline"
																				size="xs"
																				render={
																					<a
																						href={toSyllabusPdfUrl(
																							prog.structureUrl,
																						)}
																						target="_blank"
																						rel="noopener noreferrer"
																					/>
																				}>
																				<span>Structure</span>
																			</Button>
																		) : null}
																		{prog.curriculumUrl ? (
																			<Button
																				variant="outline"
																				size="xs"
																				render={
																					<a
																						href={toSyllabusPdfUrl(
																							prog.curriculumUrl,
																						)}
																						target="_blank"
																						rel="noopener noreferrer"
																					/>
																				}>
																				<span>Curriculum</span>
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
																						href={toSyllabusPdfUrl(path)}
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
																		<span className="text-xs text-muted-foreground/40">
																			—
																		</span>
																	)}
																</td>
															);
														})}
														{hasAllSemCol ? (
															<td className="px-1.5 py-2 text-center align-middle">
																{prog.allSemUrl ? (
																	<Button
																		variant="secondary"
																		size="xs"
																		render={
																			<a
																				href={toSyllabusPdfUrl(prog.allSemUrl)}
																				target="_blank"
																				rel="noopener noreferrer"
																			/>
																		}>
																		<span>View</span>
																	</Button>
																) : (
																	<span className="text-xs text-muted-foreground/40">
																		—
																	</span>
																)}
															</td>
														) : null}
														<td className="px-3 py-2.5 text-center align-middle">
															<Badge
																variant={
																	prog.status === "FINAL"
																		? "default"
																		: "secondary"
																}
																className="text-[11px]">
																{prog.status}
															</Badge>
														</td>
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
