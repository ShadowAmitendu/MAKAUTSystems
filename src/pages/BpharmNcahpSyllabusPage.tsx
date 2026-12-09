import { useState } from "react";
import {
	IconArrowDown,
	IconArrowUp,
	IconExternalLink,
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

interface NcahpDoc {
	title: string;
	category: string;
	url: string;
}

interface BpharmNcahpProgram {
	slNo: number;
	name: string;
	code: string;
	session: string;
	level: "Bachelor" | "Master";
	syllabusUrl: string;
	lastUpdate: string;
}

const SHARED_BPHARM_DOCS: NcahpDoc[] = [
	{
		title: "New B Pharm Policy wef 2026-27 as per NEP 2020",
		category: "Policy",
		url: "https://makautexam.net/aicte_details/Syllabusncahpp/Website_MoM_PCI_BPharm_Syllabus_Implementation_AY_2026_27.pdf",
	},
	{
		title: "B Pharm PCI Regulation as per NEP 2020",
		category: "Regulation",
		url: "https://makautexam.net/aicte_details/Syllabusncahpp/B.Pharm_Regulation_2026-_NEP2020_July%202026.pdf",
	},
	{
		title: "B Pharm PCI Curricular Structure as per NEP 2020",
		category: "Curricular Structure",
		url: "https://makautexam.net/aicte_details/Syllabusncahpp/B.Pharm_Curricular%20Structure_2026-_NEP2020_July%202026.pdf",
	},
];

const BPHARM_NCAHP_PROGRAMS: BpharmNcahpProgram[] = [
	{
		slNo: 1,
		name: "Bachelor of Pharmacy",
		code: "259",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl:
			"https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf",
		lastUpdate: "02.09.2026",
	},
	{
		slNo: 2,
		name: "Bachelor in Psychology",
		code: "864",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/Psychology-Behavioural%20Health.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 3,
		name: "Bachelor in Medical Radiology & Imaging Technology",
		code: "865",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/MEDICAL%20RADIOLOGY%20AND%20IMAGING%20TECHNOLOGY.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 4,
		name: "Bachelor of Nutrition and Dietetics",
		code: "866",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/Nutrition%20and%20Dietetics.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 5,
		name: "Bachelor of Medical Laboratory Sciences",
		code: "867",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/MLS%20Curriculum%20NCAHP%202025%20Final.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 6,
		name: "Bachelor of Optometry",
		code: "868",
		session: "2026-2027",
		level: "Bachelor",
		syllabusUrl: "https://ncahp.abdm.gov.in/Curriculum/Optometry.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 7,
		name: "Masters in Nutrition and Dietetics",
		code: "711",
		session: "2026-2027",
		level: "Master",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/Nutrition%20and%20Dietetics.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 8,
		name: "Master of Optometry",
		code: "712",
		session: "2026-2027",
		level: "Master",
		syllabusUrl: "https://ncahp.abdm.gov.in/Curriculum/Optometry.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 9,
		name: "Master of Medical Laboratory Science",
		code: "713",
		session: "2026-2027",
		level: "Master",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/MLS%20Curriculum%20NCAHP%202025%20Final.pdf",
		lastUpdate: "30.07.2026",
	},
	{
		slNo: 10,
		name: "Master in Medical Radiology and Imaging Technology",
		code: "714",
		session: "2026-2027",
		level: "Master",
		syllabusUrl:
			"https://ncahp.abdm.gov.in/Curriculum/MEDICAL%20RADIOLOGY%20AND%20IMAGING%20TECHNOLOGY.pdf",
		lastUpdate: "30.07.2026",
	},
];

type SortKey = "slNo" | "name" | "code" | "updated";
type SortDir = "asc" | "desc";

function parseDmyDate(raw: string): number {
	const [d, m, y] = raw.split(".").map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

interface BpharmNcahpSyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackSyllabus: () => void;
}

export function BpharmNcahpSyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackSyllabus,
}: BpharmNcahpSyllabusPageProps) {
	const [query, setQuery] = useState("");
	const [levelFilter, setLevelFilter] = useState<"All" | "Bachelor" | "Master">(
		"All",
	);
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
		setLevelFilter("All");
		applySort("slNo", "asc");
	};

	const normalized = query.trim().toLowerCase();
	const filtered = BPHARM_NCAHP_PROGRAMS.filter((prog) => {
		if (levelFilter !== "All" && prog.level !== levelFilter) return false;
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
				cmp = parseDmyDate(a.lastUpdate) - parseDmyDate(b.lastUpdate);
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
		levelFilter !== "All" ||
		sortKey !== "slNo" ||
		sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#bpharm-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="B.Pharm (PCI NEP 2020) & NCAHP Syllabus"
			/>

			<main
				id="bpharm-main-content"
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
							<BreadcrumbPage>B.Pharm (PCI NEP 2020) &amp; NCAHP</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div>
					<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
						B.Pharm as per PCI (NEP 2020) &amp; NCAHP Programs
					</h1>
				</div>

				<section aria-labelledby="bpharm-docs-heading" className="space-y-2.5">
					<h2
						id="bpharm-docs-heading"
						className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Policy, Regulations &amp; Curricular Structure
					</h2>
					<div className="grid gap-2.5 sm:grid-cols-3">
						{SHARED_BPHARM_DOCS.map((doc) => (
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
							placeholder="Search programme name or code (e.g. Pharmacy, Optometry, 259)…"
							aria-label="Search B.Pharm and NCAHP programmes"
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
																		className={`size-3.5 ${levelFilter === "All" ? "opacity-50" : "text-primary"}`}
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
																	<DropdownMenuLabel>Level</DropdownMenuLabel>
																	<DropdownMenuRadioGroup
																		value={levelFilter}
																		onValueChange={(val) => {
																			if (
																				val === "All" ||
																				val === "Bachelor" ||
																				val === "Master"
																			) {
																				setLevelFilter(val);
																			}
																		}}>
																		<DropdownMenuRadioItem value="All">
																			All levels
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="Bachelor">
																			Bachelor
																		</DropdownMenuRadioItem>
																		<DropdownMenuRadioItem value="Master">
																			Master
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
														className="w-28 px-3 py-2 text-center font-medium">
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
														All Sem Syllabus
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
																		href={prog.syllabusUrl}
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
