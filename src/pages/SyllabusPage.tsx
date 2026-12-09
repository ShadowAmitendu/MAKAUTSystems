import { useState } from "react";
import {
	IconBook,
	IconChevronRight,
	IconDownload,
	IconExternalLink,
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
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

type SyllabusCategory =
	| "NEP 2020"
	| "AICTE"
	| "Non-AICTE"
	| "Inhouse"
	| "Vocational";

interface SyllabusProgramSample {
	code: string;
	name: string;
	duration: string;
	regulation: string;
}

interface SyllabusEntry {
	id: string;
	title: string;
	category: SyllabusCategory;
	effectiveFrom: string;
	isHighlight?: boolean;
	description: string;
	tags: string[];
	officialUrl: string;
	programs: SyllabusProgramSample[];
}

const SYLLABUS_ENTRIES: SyllabusEntry[] = [
	{
		id: "nep-btech-2026",
		title: "NEP 2020 Curriculum Structure — B.Tech (1st Year)",
		category: "NEP 2020",
		effectiveFrom: "w.e.f. 2026-27",
		isHighlight: true,
		description:
			"Updated multidisciplinary first-year engineering curriculum structure aligned with NEP 2020.",
		tags: ["B.Tech", "1st Year", "Engineering"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "BS-CH101 / PH101",
				name: "Engineering Chemistry & Physics",
				duration: "Sem 1–2",
				regulation: "NEP 2020 (2026-27)",
			},
			{
				code: "ES-CS201",
				name: "Programming for Problem Solving",
				duration: "Sem 1–2",
				regulation: "NEP 2020 (2026-27)",
			},
			{
				code: "MC-101",
				name: "Universal Human Values & Skill Enhancement",
				duration: "Sem 1–2",
				regulation: "NEP 2020 (2026-27)",
			},
		],
	},
	{
		id: "nep-bpharm-2026",
		title: "B.Pharm as per PCI (NEP 2020) & NCAHP Programs",
		category: "NEP 2020",
		effectiveFrom: "w.e.f. 2026-27",
		isHighlight: true,
		description:
			"Pharmacy and allied healthcare curriculum structured per PCI and NCAHP regulatory guidelines.",
		tags: ["B.Pharm", "PCI", "NCAHP"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "BP101T",
				name: "Human Anatomy and Physiology I",
				duration: "4 Years (8 Semesters)",
				regulation: "PCI NEP 2020",
			},
			{
				code: "BP103T",
				name: "Pharmaceutics I & Pharmaceutical Analysis",
				duration: "4 Years (8 Semesters)",
				regulation: "PCI NEP 2020",
			},
			{
				code: "NCAHP-UG",
				name: "Allied & Healthcare Sciences Core",
				duration: "3–4 Years",
				regulation: "NCAHP 2026-27",
			},
		],
	},
	{
		id: "nep-4yr-ug-2023",
		title: "NEP 2020 4-Year UG Curriculum (Non-AICTE)",
		category: "NEP 2020",
		effectiveFrom: "w.e.f. 2023-24",
		isHighlight: true,
		description:
			"Four-year undergraduate curriculum with Major, Minor, Multidisciplinary, AEC, SEC, and VAC credits.",
		tags: ["BCA", "BBA", "B.Sc", "4-Year UG"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "BCA-427",
				name: "Bachelor of Computer Application (Honours / Research)",
				duration: "4 Years (8 Semesters)",
				regulation: "NEP 2020 (2023-24)",
			},
			{
				code: "BBA-401",
				name: "Bachelor of Business Administration",
				duration: "4 Years (8 Semesters)",
				regulation: "NEP 2020 (2023-24)",
			},
			{
				code: "BSC-IT",
				name: "B.Sc in IT / Data Science / Biotechnology",
				duration: "4 Years (8 Semesters)",
				regulation: "NEP 2020 (2023-24)",
			},
		],
	},
	{
		id: "aicte-ug",
		title: "AICTE UG Courses",
		category: "AICTE",
		effectiveFrom: "R18 / R23",
		description:
			"Undergraduate engineering, technology, architecture, and pharmacy syllabi for affiliated colleges.",
		tags: ["B.Tech", "B.Arch", "B.Pharm"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "CSE / IT",
				name: "B.Tech in Computer Science & Information Technology",
				duration: "4 Years",
				regulation: "AICTE Model Curriculum",
			},
			{
				code: "ECE / EE",
				name: "B.Tech in Electronics & Electrical Engineering",
				duration: "4 Years",
				regulation: "AICTE Model Curriculum",
			},
			{
				code: "ME / CE",
				name: "B.Tech in Mechanical & Civil Engineering",
				duration: "4 Years",
				regulation: "AICTE Model Curriculum",
			},
		],
	},
	{
		id: "aicte-pg",
		title: "AICTE PG Courses",
		category: "AICTE",
		effectiveFrom: "R20 / R24",
		description:
			"Postgraduate syllabi for M.Tech, MCA, MBA, and M.Pharm programmes.",
		tags: ["M.Tech", "MCA", "MBA", "M.Pharm"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "MCA-2YR",
				name: "Master of Computer Applications",
				duration: "2 Years",
				regulation: "AICTE PG",
			},
			{
				code: "MBA-2YR",
				name: "Master of Business Administration",
				duration: "2 Years",
				regulation: "AICTE PG",
			},
			{
				code: "MTECH",
				name: "M.Tech Specializations (CSE, VLSI, Power, Structural)",
				duration: "2 Years",
				regulation: "AICTE PG",
			},
		],
	},
	{
		id: "non-aicte-ug",
		title: "Non-AICTE UG Courses",
		category: "Non-AICTE",
		effectiveFrom: "CBCS / NEP",
		description:
			"Undergraduate syllabi for computer applications, management, hospitality, and applied sciences.",
		tags: ["BCA", "BBA", "BHM", "B.Sc"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "BCA",
				name: "Bachelor of Computer Application",
				duration: "3 / 4 Years",
				regulation: "CBCS & NEP 2020",
			},
			{
				code: "BBA",
				name: "Bachelor of Business Administration",
				duration: "3 / 4 Years",
				regulation: "CBCS & NEP 2020",
			},
			{
				code: "BHM / BTTM",
				name: "Hospitality & Travel Management",
				duration: "3 / 4 Years",
				regulation: "CBCS & NEP 2020",
			},
		],
	},
	{
		id: "non-aicte-pg",
		title: "Non-AICTE PG Courses",
		category: "Non-AICTE",
		effectiveFrom: "CBCS",
		description:
			"Postgraduate degree syllabi in science, healthcare administration, and media studies.",
		tags: ["M.Sc", "MHA", "Media"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "MSC-CS / DS",
				name: "M.Sc in Computer Science & Data Science",
				duration: "2 Years",
				regulation: "University CBCS",
			},
			{
				code: "MHA",
				name: "Master of Hospital Administration",
				duration: "2 Years",
				regulation: "University CBCS",
			},
			{
				code: "MSC-BT",
				name: "M.Sc in Biotechnology & Microbiology",
				duration: "2 Years",
				regulation: "University CBCS",
			},
		],
	},
	{
		id: "inhouse-ug",
		title: "Inhouse UG Courses",
		category: "Inhouse",
		effectiveFrom: "Main Campus",
		description:
			"Undergraduate programmes offered directly at the MAKAUT Haringhata Main Campus.",
		tags: ["In-House", "UG", "Haringhata"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "IH-BSC",
				name: "B.Sc in Forensic Science, IT & Applied Sciences",
				duration: "3 / 4 Years",
				regulation: "Inhouse NEP 2020",
			},
			{
				code: "IH-BTECH",
				name: "Inhouse B.Tech (CSE / IT)",
				duration: "4 Years",
				regulation: "Inhouse AICTE",
			},
		],
	},
	{
		id: "inhouse-pg",
		title: "Inhouse PG Courses",
		category: "Inhouse",
		effectiveFrom: "Main Campus",
		description:
			"Postgraduate programmes conducted by university departments at the Main Campus.",
		tags: ["In-House", "PG", "M.Sc", "M.Tech"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "IH-MSC",
				name: "M.Sc in Bioinformatics, Genetics & Applied Psychology",
				duration: "2 Years",
				regulation: "Inhouse PG",
			},
			{
				code: "IH-MTECH",
				name: "Inhouse M.Tech & MCA Programmes",
				duration: "2 Years",
				regulation: "Inhouse PG",
			},
		],
	},
	{
		id: "bvoc",
		title: "B.Voc Courses",
		category: "Vocational",
		effectiveFrom: "NSQF",
		description:
			"Skill-focused Bachelor of Vocation curricula aligned with National Skills Qualifications Framework.",
		tags: ["B.Voc", "NSQF", "Skill-Based"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "BVOC-SD",
				name: "B.Voc in Software Development",
				duration: "3 Years",
				regulation: "UGC NSQF",
			},
			{
				code: "BVOC-HM",
				name: "B.Voc in Healthcare & Hospitality Operations",
				duration: "3 Years",
				regulation: "UGC NSQF",
			},
		],
	},
	{
		id: "ccptr",
		title: "CCPTR Courses",
		category: "Vocational",
		effectiveFrom: "Certificate",
		description:
			"Certificate and continuing professional training curricula across technical and applied tracks.",
		tags: ["CCPTR", "Certificate", "Training"],
		officialUrl: "https://makautexam.net/new_syllabus.html",
		programs: [
			{
				code: "CCPTR-01",
				name: "Certificate & Diploma Skill Modules",
				duration: "6–12 Months",
				regulation: "University CCPTR",
			},
		],
	},
];

function downloadSyllabusSummary(entry: SyllabusEntry) {
	const rows = entry.programs
		.map(
			(p) =>
				`<tr><td>${p.code}</td><td>${p.name}</td><td>${p.duration}</td><td>${p.regulation}</td></tr>`,
		)
		.join("");
	const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${entry.title} — MAKAUT Syllabus</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; margin: 32px; font-size: 13px; }
    h1 { font-size: 16px; margin-bottom: 4px; }
    p { color: #555; margin-top: 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
    th { background: #f4f4f5; }
  </style>
</head>
<body>
  <h1>Maulana Abul Kalam Azad University of Technology, West Bengal</h1>
  <p><strong>${entry.title}</strong> · ${entry.category} (${entry.effectiveFrom})</p>
  <p>${entry.description}</p>
  <table>
    <thead>
      <tr><th>Code</th><th>Programme / Subject</th><th>Duration</th><th>Regulation</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</body>
</html>`;
	const blob = new Blob([html], { type: "text/html;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `MAKAUT-Syllabus-${entry.id}.html`;
	link.click();
	URL.revokeObjectURL(url);
}

interface SyllabusPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onOpenNonAicte4Yr: () => void;
	onOpenNonAicteUg: () => void;
	onOpenNonAictePg: () => void;
	onOpenAicteUg: () => void;
	onOpenAictePg: () => void;
	onOpenBpharmNcahp: () => void;
	onOpenBtechNep2026: () => void;
	onOpenBvoc: () => void;
	onOpenCcptr: () => void;
	onOpenInhouseUg: () => void;
	onOpenInhousePg: () => void;
}

export function SyllabusPage({
	theme,
	onToggleTheme,
	onBackHome,
	onOpenNonAicte4Yr,
	onOpenNonAicteUg,
	onOpenNonAictePg,
	onOpenAicteUg,
	onOpenAictePg,
	onOpenBpharmNcahp,
	onOpenBtechNep2026,
	onOpenBvoc,
	onOpenCcptr,
	onOpenInhouseUg,
	onOpenInhousePg,
}: SyllabusPageProps) {
	const [query, setQuery] = useState("");
	const [selectedEntry, setSelectedEntry] = useState<SyllabusEntry | null>(
		null,
	);

	const normalizedQuery = query.trim().toLowerCase();
	const filtered = SYLLABUS_ENTRIES.filter((entry) => {
		if (
			normalizedQuery &&
			!`${entry.title} ${entry.category} ${entry.effectiveFrom} ${entry.description} ${entry.tags.join(" ")}`
				.toLowerCase()
				.includes(normalizedQuery)
		) {
			return false;
		}
		return true;
	});

	const highlighted = filtered.filter((e) => e.isHighlight);
	const regular = filtered.filter((e) => !e.isHighlight);

	const openEntry = (entry: SyllabusEntry) => {
		if (entry.id === "nep-4yr-ug-2023") {
			onOpenNonAicte4Yr();
		} else if (entry.id === "non-aicte-ug") {
			onOpenNonAicteUg();
		} else if (entry.id === "non-aicte-pg") {
			onOpenNonAictePg();
		} else if (entry.id === "aicte-ug") {
			onOpenAicteUg();
		} else if (entry.id === "aicte-pg") {
			onOpenAictePg();
		} else if (entry.id === "nep-bpharm-2026") {
			onOpenBpharmNcahp();
		} else if (entry.id === "nep-btech-2026") {
			onOpenBtechNep2026();
		} else if (entry.id === "bvoc") {
			onOpenBvoc();
		} else if (entry.id === "ccptr") {
			onOpenCcptr();
		} else if (entry.id === "inhouse-ug") {
			onOpenInhouseUg();
		} else if (entry.id === "inhouse-pg") {
			onOpenInhousePg();
		} else {
			setSelectedEntry(entry);
		}
	};

	const renderListRow = (entry: SyllabusEntry) => {
		const isFull4Yr = entry.id === "nep-4yr-ug-2023";
		const isNonAicteUg = entry.id === "non-aicte-ug";
		const isNonAictePg = entry.id === "non-aicte-pg";
		const isAicteUg = entry.id === "aicte-ug";
		const isAictePg = entry.id === "aicte-pg";
		const isBpharmNcahp = entry.id === "nep-bpharm-2026";
		const isBtechNep = entry.id === "nep-btech-2026";
		const isBvoc = entry.id === "bvoc";
		const isCcptr = entry.id === "ccptr";
		const isInhouseUg = entry.id === "inhouse-ug";
		const isInhousePg = entry.id === "inhouse-pg";
		return (
			<li key={entry.id} className="even:bg-muted/25">
				<button
					type="button"
					onClick={() => openEntry(entry)}
					className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none sm:grid-cols-[1fr_9.5rem_8.5rem]">
					<span className="truncate text-sm font-medium text-foreground max-sm:col-span-2">
						{entry.title}
					</span>
					<div>
						<Badge variant="outline" className="text-[11px] tabular-nums">
							{entry.effectiveFrom}
						</Badge>
					</div>
					<div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
						<span>
							{isFull4Yr
								? "49 programmes"
								: isNonAicteUg
									? "52 programmes"
									: isNonAictePg
										? "41 programmes"
										: isAicteUg
										? "44 programmes"
										: isAictePg
											? "43 programmes"
											: isBtechNep
										? "30 programmes"
										: isBpharmNcahp
											? "10 programmes"
											: isBvoc
												? "12 courses"
												: isCcptr
													? "22 courses"
													: isInhouseUg
														? "45 programmes"
														: isInhousePg
														? "47 programmes"
														: "View"}
						</span>
						<IconChevronRight
							className="size-4 transition-transform group-hover:translate-x-0.5"
							aria-hidden
						/>
					</div>
				</button>
			</li>
		);
	};

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#syllabus-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Curriculum & Syllabus Directory"
			/>

			<main
				id="syllabus-main-content"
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
							<BreadcrumbPage>Syllabus</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-1">
						<h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
							New Syllabus &amp; Curriculum
						</h1>
						<p className="text-sm text-muted-foreground">
							Public curriculum directory across AICTE, Non-AICTE, Inhouse,
							Vocational, and NEP 2020 programmes.
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						className="w-fit shrink-0"
						render={
							<a
								href="https://makautexam.net/new_syllabus.html"
								target="_blank"
								rel="noopener noreferrer"
							/>
						}>
						<IconBook className="size-4" aria-hidden />
						<span>Official syllabus archive</span>
						<IconExternalLink className="size-3.5" aria-hidden />
					</Button>
				</div>

				<div className="relative">
					<IconSearch
						className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden
					/>
					<Input
						type="search"
						placeholder="Search syllabus (e.g. B.Tech, BCA, BBA, NEP 2020, B.Pharm)…"
						aria-label="Search syllabus"
						className="h-9 ps-9 pe-9 text-sm"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
					{query ? (
						<button
							type="button"
							aria-label="Clear syllabus search"
							onClick={() => setQuery("")}
							className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground">
							<IconX className="size-3.5" aria-hidden />
						</button>
					) : null}
				</div>

				{filtered.length === 0 ? (
					<Card size="sm" aria-live="polite" className="[--card-spacing:--spacing(5)]">
						<CardContent className="space-y-3 py-10 text-center">
							<p className="text-sm text-muted-foreground">
								No syllabus entries match &ldquo;{query}&rdquo;.
							</p>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() => setQuery("")}>
								Clear search
							</Button>
						</CardContent>
					</Card>
				) : (
					<div className="space-y-5">
						{highlighted.length > 0 ? (
							<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
								<CardHeader className="py-3.5">
									<CardTitle className="text-sm font-semibold">
										NEP 2020 &amp; Latest Curricula
									</CardTitle>
								</CardHeader>
								<Separator />
								<CardContent className="px-0">
									<ul className="divide-y">{highlighted.map(renderListRow)}</ul>
								</CardContent>
							</Card>
						) : null}

						{regular.length > 0 ? (
							<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
								<CardHeader className="py-3.5">
									<CardTitle className="text-sm font-semibold">
										Course Curricula
									</CardTitle>
								</CardHeader>
								<Separator />
								<CardContent className="px-0">
									<ul className="divide-y">{regular.map(renderListRow)}</ul>
								</CardContent>
							</Card>
						) : null}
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
						href="/"
						onClick={(e) => {
							e.preventDefault();
							onBackHome();
						}}
						className="shrink-0 transition-colors hover:text-foreground">
						Back to home
					</a>
				</div>
			</footer>

			<Dialog
				open={selectedEntry !== null}
				onOpenChange={(open) => {
					if (!open) setSelectedEntry(null);
				}}>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>{selectedEntry?.title}</DialogTitle>
						<DialogDescription>
							{selectedEntry?.category} · {selectedEntry?.effectiveFrom}
						</DialogDescription>
					</DialogHeader>

					{selectedEntry ? (
						<div className="space-y-4">
							<p className="text-xs leading-relaxed text-muted-foreground">
								{selectedEntry.description}
							</p>
							<Separator />
							<ScrollArea className="w-full rounded-md border">
								<table className="w-full text-left text-xs">
									<thead className="border-b bg-muted/40 uppercase text-muted-foreground">
										<tr>
											<th className="px-3 py-2 font-medium">Code</th>
											<th className="px-3 py-2 font-medium">
												Programme / Subject
											</th>
											<th className="px-3 py-2 font-medium">Duration</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{selectedEntry.programs.map((prog) => (
											<tr key={prog.code}>
												<td className="px-3 py-2 font-mono font-medium whitespace-nowrap">
													{prog.code}
												</td>
												<td className="px-3 py-2">{prog.name}</td>
												<td className="px-3 py-2 text-muted-foreground whitespace-nowrap">
													{prog.duration}
												</td>
											</tr>
										))}
									</tbody>
								</table>
								<ScrollBar orientation="horizontal" />
							</ScrollArea>
						</div>
					) : null}

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => {
								if (selectedEntry) downloadSyllabusSummary(selectedEntry);
							}}>
							<IconDownload className="size-3.5" aria-hidden />
							<span>Download summary</span>
						</Button>
						{selectedEntry ? (
							<Button
								size="sm"
								render={
									<a
										href={selectedEntry.officialUrl}
										target="_blank"
										rel="noopener noreferrer"
									/>
								}>
								<span>Open official page</span>
								<IconExternalLink className="size-3.5" aria-hidden />
							</Button>
						) : null}
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
