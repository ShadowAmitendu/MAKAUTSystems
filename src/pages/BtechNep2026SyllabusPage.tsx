import { useState } from "react";
import {
	IconArrowDown,
	IconArrowUp,
	IconSearch,
	IconSelector,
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
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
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

const BASE = "https://makautexam.net/aicte_details/";
const CURRICULUM_URL = `${BASE}Coursestructurenep/curriculum_btechnep26.pdf`;
const SEM1_URL = `${BASE}Syllabusnep/sem126.pdf`;
const SEM2_URL = `${BASE}Syllabusnep/sem226.pdf`;

interface BtechProgram {
	slNo: number;
	name: string;
	code: string;
	session: string;
	lastUpdate: string;
}

const BTECH_NEP_PROGRAMS: BtechProgram[] = [
	{ slNo: 1, name: "B.Tech in Computer Sc. & Engineering", code: "451", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 2, name: "B.Tech in Information Technology", code: "452", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 3, name: "B.Tech in Electronics & Communications Engg", code: "453", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 4, name: "B.Tech in Chemical Engineering", code: "454", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 5, name: "B.Tech in Mechanical Engineering", code: "455", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 6, name: "B.Tech in Civil Engineering", code: "456", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 7, name: "B.Tech in Textile Technology", code: "457", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 8, name: "B.Tech in Electrical Engineering", code: "458", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 9, name: "B.Tech in Leather Technology", code: "459", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 10, name: "B.Tech in Electrical & Electronics Engineering", code: "460", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 11, name: "B.Tech in Biomedical Engineering", code: "461", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 12, name: "B.Tech in Automobile Engineering", code: "462", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 13, name: "B.Tech in Food Technology", code: "463", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 14, name: "B.Tech in Apparel & Production Management", code: "464", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 15, name: "B.Tech in Civil & Environmental Engineering", code: "465", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 16, name: "B.Tech in Applied Electronics & Instrumentation Engineering", code: "466", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 17, name: "B.Tech in Electrical & Computer Engineering", code: "467", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 18, name: "B.Tech in Computer Science and Information Technology", code: "468", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 19, name: "B.Tech in Computer Science and Engineering (Data Science)", code: "469", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 20, name: "B.Tech in Artificial Intelligence and Machine Learning", code: "470", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 21, name: "B.Tech in Computer Science And Engineering (Artificial Intelligence and Machine Learning)", code: "471", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 22, name: "B.Tech in Computer Science And Engineering (Internet of Things and Cyber Security including Block Chain Technology)", code: "472", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 23, name: "B.Tech in Artificial Intelligence And Data Science", code: "473", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 24, name: "B.Tech in Computer Science and Business System", code: "474", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 25, name: "B.Tech in Computer Science And Engineering (Internet of Things)", code: "475", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 26, name: "B.Tech in Computer Science & Design (CSD)", code: "476", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 27, name: "B.Tech in Computer Science and Engineering (Cyber Security)", code: "477", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 28, name: "B.Tech in Electronics and Computer Science", code: "478", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 29, name: "B.Tech in Computer Science and Engineering (Artificial Intelligence)", code: "479", session: "2026-2027", lastUpdate: "03-09-2026" },
	{ slNo: 30, name: "B.Tech in Artificial Intelligence", code: "480", session: "2026-2027", lastUpdate: "03-09-2026" },
];

type SortKey = "slNo" | "name" | "code" | "updated";
type SortDir = "asc" | "desc";
type TrackFilter = "All" | "CSE & IT" | "AI & Data" | "Core Engg";

function parseDmyDashDate(raw: string): number {
	const [d, m, y] = raw.split("-").map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

interface BtechNep2026SyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function BtechNep2026SyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: BtechNep2026SyllabusPageProps) {
	const [query, setQuery] = useState("");
	const [trackFilter, setTrackFilter] = useState<TrackFilter>("All");
	const [sortKey, setSortKey] = useState<SortKey>("slNo");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: SortKey, dir: SortDir) => {
		setSortKey(key);
		setSortDir(dir);
	};

	const toggleSort = (key: SortKey) => {
		if (sortKey === key) {
			setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
		} else {
			setSortKey(key);
			setSortDir(key === "updated" ? "desc" : "asc");
		}
	};

	const resetAll = () => {
		setQuery("");
		setTrackFilter("All");
		applySort("slNo", "asc");
	};

	const normalized = query.trim().toLowerCase();
	const filtered = BTECH_NEP_PROGRAMS.filter((prog) => {
		const lower = prog.name.toLowerCase();
		if (trackFilter === "AI & Data") {
			if (!lower.includes("artificial intelligence") && !lower.includes("data")) {
				return false;
			}
		} else if (trackFilter === "CSE & IT") {
			if (!lower.includes("computer") && !lower.includes("information technology")) {
				return false;
			}
		} else if (trackFilter === "Core Engg") {
			if (
				lower.includes("computer") ||
				lower.includes("information technology") ||
				lower.includes("artificial intelligence")
			) {
				return false;
			}
		}
		if (
			normalized &&
			!`${prog.name} ${prog.code} ${prog.session}`
				.toLowerCase()
				.includes(normalized)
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
			case "updated":
				cmp = parseDmyDashDate(a.lastUpdate) - parseDmyDashDate(b.lastUpdate);
				break;
		}
		return sortDir === "asc" ? cmp : -cmp;
	});

	const sessionGroups = Array.from(new Set(filtered.map((p) => p.session)))
		.sort()
		.map((session) => ({
			session,
			programs: filtered.filter((p) => p.session === session),
		}));

	const hasActiveFilter =
		query !== "" ||
		trackFilter !== "All" ||
		sortKey !== "slNo" ||
		sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#btech-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="B.Tech (1st Year) NEP 2020 Syllabus"
			/>

			<main
				id="btech-main-content"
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
							<BreadcrumbPage>B.Tech (1st Year) NEP 2020</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div className="space-y-1">
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						AICTE UG NEP 2020 — B.Tech (1st Year) Curriculum &amp; Syllabus
					</h1>
					<p className="text-xs text-muted-foreground">
						Suggestions regarding curriculum and syllabus:{" "}
						<a
							href="mailto:feedback.bos.makaut@gmail.com"
							className="font-medium text-foreground underline-offset-4 hover:underline">
							feedback.bos.makaut@gmail.com
						</a>
					</p>
				</div>

				<div className="flex items-center gap-2">
					<div className="relative flex-1">
						<IconSearch
							className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden
						/>
						<Input
							type="search"
							placeholder="Search course name or code (e.g. CSE, AI, 451)…"
							aria-label="Search B.Tech 1st year courses"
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

				{filtered.length === 0 ? (
					<Card
						size="sm"
						aria-live="polite"
						className="[--card-spacing:--spacing(5)]">
						<CardContent className="space-y-3 py-10 text-center">
							<p className="text-sm text-muted-foreground">
								No courses match your search or filter.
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
						{sessionGroups.map((group) => (
							<Card
								key={group.session}
								size="sm"
								className="gap-0 overflow-clip py-0 [--card-spacing:--spacing(5)]">
								<CardHeader className="sticky top-[66px] z-10 bg-card py-3.5">
									<CardTitle className="text-sm font-semibold">
										Academic Session {group.session}
									</CardTitle>
								</CardHeader>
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
														className="px-3 py-2 font-medium">
														<DropdownMenu>
															<DropdownMenuTrigger
																render={
																	<button
																		type="button"
																		className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 uppercase hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
																	/>
																}>
																<span>Course</span>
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
																		className={`size-3.5 ${trackFilter === "All" ? "opacity-50" : "text-primary"}`}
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
																	<DropdownMenuLabel>Track</DropdownMenuLabel>
																	<DropdownMenuRadioGroup
																		value={trackFilter}
																		onValueChange={(val) => {
																			if (
																				val === "All" ||
																				val === "CSE & IT" ||
																				val === "AI & Data" ||
																				val === "Core Engg"
																			) {
																				setTrackFilter(val);
																			}
																		}}>
																		<DropdownMenuRadioItem value="All">
																			All tracks
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="CSE & IT">
																			CSE &amp; IT
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="AI & Data">
																			AI &amp; Data
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="Core Engg">
																			Core Engineering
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
													<th className="px-3 py-2 text-center font-medium">
														Curriculum Structure
													</th>
													<th className="px-3 py-2 text-center font-mono font-medium">
														Sem 1
													</th>
													<th className="px-3 py-2 text-center font-mono font-medium">
														Sem 2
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
														<td className="px-4 py-2.5 align-middle font-medium text-foreground">
															{prog.name}
														</td>
														<td className="px-3 py-2.5 text-center align-middle font-mono text-xs font-medium tabular-nums">
															{prog.code}
														</td>
														<td className="px-3 py-2.5 text-center align-middle">
															<Button
																variant="outline"
																size="xs"
																render={
																	<a
																		href={CURRICULUM_URL}
																		target="_blank"
																		rel="noopener noreferrer"
																	/>
																}>
																<span>View</span>
															</Button>
														</td>
														<td className="px-3 py-2.5 text-center align-middle">
															<Button
																variant="outline"
																size="xs"
																render={
																	<a
																		href={SEM1_URL}
																		target="_blank"
																		rel="noopener noreferrer"
																	/>
																}>
																<span>View</span>
															</Button>
														</td>
														<td className="px-3 py-2.5 text-center align-middle">
															<Button
																variant="outline"
																size="xs"
																render={
																	<a
																		href={SEM2_URL}
																		target="_blank"
																		rel="noopener noreferrer"
																	/>
																}>
																<span>View</span>
															</Button>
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
							</Card>
						))}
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
