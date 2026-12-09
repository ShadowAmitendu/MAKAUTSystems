import { useState } from "react";
import {
	IconArrowDown,
	IconArrowUp,
	IconChevronDown,
	IconExternalLink,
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
import { Card, CardContent } from "@/components/ui/card";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { CDP_COURSES, CDP_SYLLABUS_URL } from "@/data/cdp-courses";

type SortKey = "id" | "name" | "duration" | "commencement" | "completion" | "partner";
type SortDir = "asc" | "desc";
type DurationFilter = "All" | 3 | 6 | 12 | 24;

function parseDmyDate(dmy: string): number {
	const [d, m, y] = dmy.split("/").map(Number);
	if (!d || !m || !y) return 0;
	return new Date(y, m - 1, d).getTime();
}

interface CdpCoursesPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackCdp: () => void;
}

export function CdpCoursesPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackCdp,
}: CdpCoursesPageProps) {
	const [query, setQuery] = useState("");
	const [durationFilter, setDurationFilter] = useState<DurationFilter>("All");
	const [sortKey, setSortKey] = useState<SortKey>("id");
	const [sortDir, setSortDir] = useState<SortDir>("asc");

	const applySort = (key: SortKey, dir: SortDir) => {
		setSortKey(key);
		setSortDir(dir);
	};

	const resetAll = () => {
		setQuery("");
		setDurationFilter("All");
		applySort("id", "asc");
	};

	const normalizedQuery = query.trim().toLowerCase();
	const filteredCourses = CDP_COURSES.filter((course) => {
		if (durationFilter !== "All" && course.durationMonths !== durationFilter) {
			return false;
		}
		if (
			normalizedQuery &&
			!`${course.name} ${course.durationMonths} ${course.partner} ${course.email}`
				.toLowerCase()
				.includes(normalizedQuery)
		) {
			return false;
		}
		return true;
	}).sort((a, b) => {
		let cmp = 0;
		switch (sortKey) {
			case "id":
				cmp = a.id - b.id;
				break;
			case "name":
				cmp = a.name.localeCompare(b.name);
				break;
			case "duration":
				cmp = a.durationMonths - b.durationMonths;
				break;
			case "commencement":
				cmp = parseDmyDate(a.commencement) - parseDmyDate(b.commencement);
				break;
			case "completion":
				cmp = parseDmyDate(a.completion) - parseDmyDate(b.completion);
				break;
			case "partner":
				cmp = a.partner.localeCompare(b.partner);
				break;
		}
		return sortDir === "asc" ? cmp : -cmp;
	});

	const hasActiveFilter =
		query || durationFilter !== "All" || sortKey !== "id" || sortDir !== "asc";

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#cdp-courses-main"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Certificate, Diploma & PGD Courses"
			/>

			<main
				id="cdp-courses-main"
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
								href="/cdp"
								onClick={(e) => {
									e.preventDefault();
									onBackCdp();
								}}>
								Certificate / Diploma / PGD Courses
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>Courses Offered</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<section className="space-y-1">
					<h1 className="font-heading text-2xl font-semibold tracking-tight">
						List of Certificate / Diploma / PG Diploma Courses
					</h1>
					<p className="text-sm text-muted-foreground">
						Approved CDP programmes, durations, session dates, and collaborative
						partner institutes.
					</p>
				</section>

				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="relative flex-1">
						<IconSearch
							className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden
						/>
						<Input
							type="search"
							placeholder="Search by course name, duration, or partner…"
							aria-label="Search CDP courses"
							className="h-9 ps-9 pe-9 text-sm"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
						/>
						{query ? (
							<button
								type="button"
								aria-label="Clear course search"
								onClick={() => setQuery("")}
								className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground">
								<IconX className="size-3.5" aria-hidden />
							</button>
						) : null}
					</div>

					<div className="flex flex-wrap items-center gap-1.5">
						{(["All", 3, 6, 12, 24] as const).map((dur) => (
							<Button
								key={String(dur)}
								type="button"
								size="sm"
								variant={durationFilter === dur ? "default" : "outline"}
								onClick={() => setDurationFilter(dur)}>
								{dur === "All" ? "All durations" : `${dur} mo`}
							</Button>
						))}
						{hasActiveFilter ? (
							<Button
								type="button"
								variant="ghost"
								size="sm"
								onClick={resetAll}>
								Reset
							</Button>
						) : null}
					</div>
				</div>

				{filteredCourses.length === 0 ? (
					<Card size="sm" aria-live="polite" className="[--card-spacing:--spacing(5)]">
						<CardContent className="space-y-3 py-10 text-center">
							<p className="text-sm text-muted-foreground">
								No courses match your search or duration filter.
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
					<Card
						size="sm"
						className="gap-0 overflow-clip py-0 [--card-spacing:--spacing(5)]">
						<CardContent className="px-0">
							<div className="w-full">
								<table className="w-full text-left text-xs">
									<thead className="sticky top-[66px] z-10 border-b bg-muted/95 text-[11px] uppercase text-muted-foreground backdrop-blur-sm">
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
																className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
																<span>Course Name</span>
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
																onClick={() => applySort("name", "asc")}>
																<IconArrowUp className="size-3.5" aria-hidden />
																<span>A to Z</span>
															</DropdownMenuItem>
															<DropdownMenuItem
																onClick={() => applySort("name", "desc")}>
																<IconArrowDown className="size-3.5" aria-hidden />
																<span>Z to A</span>
															</DropdownMenuItem>
														</DropdownMenuGroup>
													</DropdownMenuContent>
												</DropdownMenu>
											</th>
											<th
												aria-sort={
													sortKey === "duration"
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
																<span>Duration</span>
																<IconChevronDown
																	className="size-3.5 opacity-60"
																	aria-hidden
																/>
															</button>
														}
													/>
													<DropdownMenuContent align="center" className="w-40">
														<DropdownMenuGroup>
															<DropdownMenuLabel>Sort</DropdownMenuLabel>
															<DropdownMenuItem
																onClick={() => applySort("duration", "asc")}>
																<IconArrowUp className="size-3.5" aria-hidden />
																<span>Shortest first</span>
															</DropdownMenuItem>
															<DropdownMenuItem
																onClick={() => applySort("duration", "desc")}>
																<IconArrowDown className="size-3.5" aria-hidden />
																<span>Longest first</span>
															</DropdownMenuItem>
														</DropdownMenuGroup>
													</DropdownMenuContent>
												</DropdownMenu>
											</th>
											<th className="px-2 py-2 text-center font-medium whitespace-nowrap">
												Start
											</th>
											<th className="px-2 py-2 text-center font-medium whitespace-nowrap">
												End
											</th>
											<th
												aria-sort={
													sortKey === "partner"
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
																<span>Partner</span>
																<IconChevronDown
																	className="size-3.5 opacity-60"
																	aria-hidden
																/>
															</button>
														}
													/>
													<DropdownMenuContent align="center" className="w-40">
														<DropdownMenuGroup>
															<DropdownMenuLabel>Sort</DropdownMenuLabel>
															<DropdownMenuItem
																onClick={() => applySort("partner", "asc")}>
																<IconArrowUp className="size-3.5" aria-hidden />
																<span>A to Z</span>
															</DropdownMenuItem>
															<DropdownMenuItem
																onClick={() => applySort("partner", "desc")}>
																<IconArrowDown className="size-3.5" aria-hidden />
																<span>Z to A</span>
															</DropdownMenuItem>
														</DropdownMenuGroup>
													</DropdownMenuContent>
												</DropdownMenu>
											</th>
											<th className="px-2 py-2 text-center font-medium whitespace-nowrap">
												Email
											</th>
											<th className="py-2 pl-2 pr-4 text-right font-medium whitespace-nowrap">
												Syllabus
											</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{filteredCourses.map((course) => (
											<tr
												key={course.id}
												className="transition-colors even:bg-muted/25 hover:bg-muted/45">
												<td className="py-2.5 pl-4 pr-2 align-middle font-medium text-foreground">
													{course.name}
												</td>
												<td className="px-2 py-2.5 text-center align-middle font-mono text-xs tabular-nums whitespace-nowrap">
													{course.durationMonths} mo
												</td>
												<td className="px-2 py-2.5 text-center align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
													{course.commencement}
												</td>
												<td className="px-2 py-2.5 text-center align-middle font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
													{course.completion}
												</td>
												<td className="px-2 py-2.5 text-center align-middle text-muted-foreground">
													{course.partner}
												</td>
												<td className="px-2 py-2.5 text-center align-middle text-muted-foreground">
													{course.email ? (
														<a
															href={`mailto:${course.email}`}
															className="hover:text-foreground hover:underline">
															{course.email}
														</a>
													) : (
														<span className="text-muted-foreground/45">—</span>
													)}
												</td>
												<td className="py-2.5 pl-2 pr-4 text-right align-middle">
													<Button
														variant="outline"
														size="xs"
														render={
															<a
																href={CDP_SYLLABUS_URL}
																target="_blank"
																rel="noopener noreferrer">
																<span>View</span>
																<IconExternalLink
																	className="size-3"
																	aria-hidden
																/>
															</a>
														}
													/>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</CardContent>
					</Card>
				)}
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
