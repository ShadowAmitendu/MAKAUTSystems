import {
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import type { TablerIcon } from "@tabler/icons-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuLabel,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	IconArrowDown,
	IconArrowRight,
	IconArrowUp,
	IconArrowUpRight,
	IconArrowsSort,
	IconAward,
	IconBell,
	IconBook,
	IconCalendar,
	IconExternalLink,
	IconFileText,
	IconFilter,
	IconLayoutGrid,
	IconLoader2,
	IconLogin,
	IconRosetteDiscountCheck,
	IconScript,
	IconSearch,
	IconX,
} from "@tabler/icons-react";
import { PortalHeader } from "@/components/PortalHeader";
import { AictePgSyllabusPage } from "@/pages/AictePgSyllabusPage";
import { AicteUgSyllabusPage } from "@/pages/AicteUgSyllabusPage";
import { BpharmNcahpSyllabusPage } from "@/pages/BpharmNcahpSyllabusPage";
import { BtechNep2026SyllabusPage } from "@/pages/BtechNep2026SyllabusPage";
import { BvocSyllabusPage } from "@/pages/BvocSyllabusPage";
import { CcptrSyllabusPage } from "@/pages/CcptrSyllabusPage";
import { CdpCoursesPage } from "@/pages/CdpCoursesPage";
import { CdpExamPage } from "@/pages/CdpExamPage";
import { CdpPage } from "@/pages/CdpPage";
import { CdpPartnerLoginPage } from "@/pages/CdpPartnerLoginPage";
import { CdpStudentLoginPage } from "@/pages/CdpStudentLoginPage";
import { InhousePgSyllabusPage } from "@/pages/InhousePgSyllabusPage";
import { InhouseUgSyllabusPage } from "@/pages/InhouseUgSyllabusPage";
import { NonAicte4YrSyllabusPage } from "@/pages/NonAicte4YrSyllabusPage";
import { NonAictePgSyllabusPage } from "@/pages/NonAictePgSyllabusPage";
import { NonAicteUgSyllabusPage } from "@/pages/NonAicteUgSyllabusPage";
import { SignInPage } from "@/pages/PortalLogin";
import { RoutinePage } from "@/pages/RoutinePage";
import { SyllabusPage } from "@/pages/SyllabusPage";
import { TndPage } from "@/pages/TndPage";
import { StudentDashboard } from "@/roles/student";

/* ---------- Types ---------- */

type Theme = "light" | "dark";
type MainTab = "services" | "notices";
type NoticeType = "Announcement" | "Letter" | "Application";
type NoticeSortField = "type" | "date";
type SortDirection = "asc" | "desc";

interface NoticeSort {
	field: NoticeSortField;
	dir: SortDirection;
}

interface Service {
	title: string;
	description: string;
	cta: string;
	href: string;
	icon: TablerIcon;
	tint: string;
	external?: boolean;
	featured?: boolean;
}

interface Notice {
	date?: string;
	title: string;
	url: string;
	type: NoticeType;
	isNew?: boolean;
}

interface NoticeApiRow {
	status: number | string;
	notice_date?: string;
	title: string;
	file_url: string;
}

interface NoticeApiResponse {
	data: NoticeApiRow[];
}

/* ---------- Data ---------- */

const PORTAL = "https://makaut1.ucanapply.com/smartexam/public/";
const THEME_STORAGE_KEY = "theme";
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

const NOTICE_TYPES: readonly NoticeType[] = [
	"Announcement",
	"Letter",
	"Application",
];

const NOTICE_TYPE_STYLES: Record<NoticeType, string> = {
	Announcement:
		"border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300",
	Letter:
		"border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
	Application:
		"border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
};

const NOTICE_DOT_STYLES: Record<NoticeType, string> = {
	Announcement: "bg-sky-500 dark:bg-sky-400",
	Letter: "bg-amber-500 dark:bg-amber-400",
	Application: "bg-emerald-500 dark:bg-emerald-400",
};

const NOTICE_ROW_TINTS: Record<NoticeType, string> = {
	Announcement:
		"bg-sky-500/[0.04] hover:bg-sky-500/[0.09] focus-visible:bg-sky-500/[0.09] dark:bg-sky-400/[0.05] dark:hover:bg-sky-400/[0.11] dark:focus-visible:bg-sky-400/[0.11]",
	Letter:
		"bg-amber-500/[0.04] hover:bg-amber-500/[0.09] focus-visible:bg-amber-500/[0.09] dark:bg-amber-400/[0.05] dark:hover:bg-amber-400/[0.11] dark:focus-visible:bg-amber-400/[0.11]",
	Application:
		"bg-emerald-500/[0.04] hover:bg-emerald-500/[0.09] focus-visible:bg-emerald-500/[0.09] dark:bg-emerald-400/[0.05] dark:hover:bg-emerald-400/[0.11] dark:focus-visible:bg-emerald-400/[0.11]",
};

const PORTAL_SERVICE: Service = {
	title: "Member's Area",
	description:
		"Sign in to access admit cards, exam forms, results, and academic services.",
	cta: "Sign in",
	href: "/signin",
	icon: IconLogin,
	tint: "bg-sky-500/[0.06] dark:bg-sky-400/[0.08]",
	featured: true,
};

const SERVICES: Service[] = [
	{
		title: "Examination Routine",
		description: "Check upcoming examination dates, shifts, and timings.",
		cta: "View routine",
		href: "/routine",
		icon: IconCalendar,
		tint: "bg-amber-500/[0.06] dark:bg-amber-400/[0.08]",
	},
	{
		title: "New Syllabus",
		description: "Browse the latest curriculum and syllabus by course.",
		cta: "Open syllabus",
		href: "/syllabus",
		icon: IconBook,
		tint: "bg-emerald-500/[0.06] dark:bg-emerald-400/[0.08]",
	},
	{
		title: "Transcript / Duplicate Grade Card",
		description: "Apply online for an official transcript or duplicate grade card.",
		cta: "Apply now",
		href: "/tnd",
		icon: IconScript,
		tint: "bg-violet-500/[0.06] dark:bg-violet-400/[0.08]",
	},
	{
		title: "Verification of Academic Credentials",
		description: "Submit a request to verify academic records and certificates.",
		cta: "Apply now",
		href: "/tnd",
		icon: IconRosetteDiscountCheck,
		tint: "bg-teal-500/[0.06] dark:bg-teal-400/[0.08]",
	},
	{
		title: "Certificate / Diploma / PGD Courses",
		description:
			"Explore short-term, diploma, and postgraduate diploma programmes.",
		cta: "Explore courses",
		href: "/cdp",
		icon: IconAward,
		tint: "bg-rose-500/[0.06] dark:bg-rose-400/[0.08]",
	},
];

const STATIC_APPLICATIONS: Notice[] = [
	{
		date: "14 Oct 2021",
		title: "Norms for the Courier Services of Transcripts",
		url: "https://s3-ap-southeast-1.amazonaws.com/makautexam.net/pdf18/2019/MAKAUT_COURIER_NOTICE.pdf",
		type: "Application",
		isNew: true,
	},
	{
		date: "04 Oct 2021",
		title: "Application form for Provisional Certificate",
		url: "http://makautexam.net/pdf18/provisional-certificate.pdf",
		type: "Application",
	},
	{
		date: "27 Sep 2021",
		title: "Application form for Transcripts",
		url: "http://makautexam.net/pdf18/Transcript_Application_Form.pdf",
		type: "Application",
	},
	{
		date: "19 Sep 2021",
		title: "Application form for Duplicate Grade Card & Certificate",
		url: "http://makautexam.net/pdf18/2019/duplicate-form.pdf",
		type: "Application",
	},
	{
		date: "08 Sep 2021",
		title: "Percentage Conversion Information",
		url: "http://makautexam.net/pdf18/Percentage-Conversion.pdf",
		type: "Application",
	},
	{
		date: "24 Aug 2021",
		title:
			"Notice for fees of Provisional Certificate, Transcripts, and Duplicate Grade Card & Certificate",
		url: "http://makautexam.net/pdf18/transcript_online.pdf",
		type: "Application",
	},
];

const STATIC_LETTERS: Notice[] = [
	{
		date: "18 Oct 2021",
		title: "Updated GE Baskets for CBCS structure programs",
		url: "http://makautexam.net/aicte_details/Syllabus/GEBasket.pdf",
		type: "Announcement",
	},
	{
		date: "15 Oct 2021",
		title:
			"Notice regarding enrolment of 1st semester students of AY 2021-22 and submission of Continuous Evaluation (CA)",
		url: "http://makautexam.net/pdf18/2021/notice_regarindg_ca_enrollment20201.pdf",
		type: "Letter",
	},
	{
		date: "09 Oct 2021",
		title: "Results publication of B.VoC Even Semester 2020-21",
		url: "http://makautexam.net/pdf21/B.Voc-Publication-1.pdf",
		type: "Announcement",
	},
	{
		date: "22 Sep 2021",
		title:
			"Notice for Publication of results of Special Supplementary Examinations 2020-21",
		url: "http://makautexam.net/pdf21/Notification%20for%20Publication%20of%20results%20of%20special%20supplementary%20Exam%202020-21.pdf",
		type: "Letter",
	},
	{
		date: "10 Sep 2021",
		title:
			"Form fill-up of Backlog Students for Special Supplementary (Even) Evaluation 2020-21",
		url: "http://makautexam.net/pdf21/Notice_for_form_fillup_Special_Supplementary_2020_21_100921.pdf",
		type: "Letter",
	},
	{
		date: "03 Sep 2021",
		title: "Notice for Special Enrollment 2020-21",
		url: "http://makautexam.net/pdf21/Notice_for_Special_Enrollment_2020_21.pdf",
		type: "Letter",
	},
	{
		date: "29 Aug 2021",
		title: "Certificate and Grade Card Distribution",
		url: "http://makautexam.net/pdf21/Notice%20for%20Certificate%20and%20Grade%20Card%20Distribution.pdf",
		type: "Letter",
	},
	{
		date: "18 Aug 2021",
		title: "Academic calendar 2021-22",
		url: "http://makautexam.net/pdf21/Academic-calendar-2021-22.pdf",
		type: "Letter",
	},
	{
		date: "12 Aug 2021",
		title:
			"Notification for Publication of results of Intermediate Year Students of Even Semester 2020-21",
		url: "http://makautexam.net/pdf21/Notification%20for%20Publication%20of%20results%20of%20Intermediate%20Year%20Students%20of%20Even%20Semester%202020-21.pdf",
		type: "Announcement",
	},
	{
		date: "05 Aug 2021",
		title: "Guidelines for MOOCs (Updated on Aug 05, 21)",
		url: "http://makautexam.net/pdf21/GUIDELINES-FOR-MOOCS-Aug-2021.pdf",
		type: "Letter",
	},
	{
		date: "22 Jul 2021",
		title:
			"Notification for Publication of results of Final Year Students of Even Semester 2020-21",
		url: "http://makautexam.net/pdf21/Notification%20for%20Publication%20of%20results%20of%20Final%20Year%20Students%20of%20Even%20Semester%202020-21_97_220721.pdf",
		type: "Announcement",
	},
	{
		date: "15 Jul 2021",
		title:
			"Notice on Form fill-up for Regular & Backlog Students for Intermediate Semester (Even) Examinations 2020-21",
		url: "http://makautexam.net/pdf21/notice_intemediate_form_fillup.pdf",
		type: "Letter",
	},
	{
		date: "06 Jul 2021",
		title:
			"Notice on Online Examination process for final year students of End Semester (Even) Examinations 2020-21",
		url: "http://makautexam.net/pdf21/online_process_even_sem2021.pdf",
		type: "Letter",
	},
	{
		date: "28 Jun 2021",
		title: "Notice for form fill up for final year Even sem 2020-21",
		url: "http://makautexam.net/pdf21/Notice%20for%20form%20fillup_final%20year%20Even%20sem_2020-21_280621.pdf",
		type: "Letter",
	},
	{
		date: "14 Jun 2021",
		title: "Revised schedule of Even Semester 2020-21",
		url: "http://makautexam.net/pdf21/RevisedScheduleEvenSemester202021.pdf",
		type: "Letter",
	},
];

/* ---------- Helpers ---------- */

const ext = (external?: boolean) =>
	external ? { target: "_blank", rel: "noopener noreferrer" } : {};

function getInitialTheme(): Theme {
	if (typeof window === "undefined") return "light";
	try {
		const saved = localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "light" || saved === "dark") return saved;
	} catch {
		// Ignore storage access errors.
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

function suppressTransitionsOnce(): () => void {
	const style = document.createElement("style");
	style.textContent = "*,*::before,*::after{transition:none!important}";
	document.head.appendChild(style);
	return () => style.remove();
}

function applyThemeClass(
	theme: Theme,
	{ suppressTransitions = true }: { suppressTransitions?: boolean } = {},
) {
	const root = document.documentElement;
	if (!suppressTransitions) {
		root.classList.remove("light", "dark");
		root.classList.add(theme);
		return;
	}
	const restore = suppressTransitionsOnce();
	root.classList.remove("light", "dark");
	root.classList.add(theme);
	void document.body?.offsetHeight;
	requestAnimationFrame(() => {
		requestAnimationFrame(restore);
	});
}

function mergeNotices(liveNotices: Notice[]): Notice[] {
	const seen = new Set(liveNotices.map((n) => n.url));
	const uniqueStatic = [
		...STATIC_APPLICATIONS.filter((n) => n.isNew),
		...STATIC_LETTERS,
		...STATIC_APPLICATIONS.filter((n) => !n.isNew),
	].filter((n) => !seen.has(n.url));

	return [...liveNotices, ...uniqueStatic];
}

const FALLBACK_NOTICES: Notice[] = [
	STATIC_LETTERS[0],
	STATIC_LETTERS[1],
	STATIC_APPLICATIONS[0],
	STATIC_LETTERS[2],
	STATIC_LETTERS[3],
	...STATIC_LETTERS.slice(4),
	...STATIC_APPLICATIONS.slice(1),
];

/* ---------- Components ---------- */

function ServiceCard({
	s,
	onNavigate,
}: {
	s: Service;
	onNavigate?: () => void;
}) {
	const Icon = s.icon;

	return (
		<Card
			size="sm"
			className={`h-full justify-between gap-2 transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)] ${s.tint}`}>
				<CardHeader>
					<div className="flex items-start justify-between gap-3.5">
						<div className="min-w-0 flex-1 space-y-1.5">
							<CardTitle className="text-base font-semibold leading-snug tracking-normal text-balance normal-case lg:text-[17px]">
								{s.title}
							</CardTitle>
							<CardDescription className="text-sm leading-snug text-pretty lg:text-[15px]">
								{s.description}
							</CardDescription>
						</div>
						<div
							className={`flex size-9 shrink-0 items-center justify-center rounded-md lg:size-10 ${
								s.featured
									? "bg-primary text-primary-foreground"
									: "bg-primary/15 text-primary"
							}`}>
							<Icon className="size-4.5 lg:size-5" aria-hidden />
						</div>
					</div>
				</CardHeader>
				<CardFooter>
					<Button
						variant={s.featured ? "default" : "outline"}
						size="sm"
						className="w-full justify-between"
						render={
							<a
								href={s.href}
								{...ext(s.external)}
								onClick={
									onNavigate
										? (e) => {
												e.preventDefault();
												onNavigate();
											}
										: undefined
								}
							/>
						}>
						<span>{s.cta}</span>
						{s.external ? (
							<IconExternalLink className="size-3.5" aria-hidden />
						) : (
							<IconArrowRight className="size-3.5" aria-hidden />
						)}
					</Button>
				</CardFooter>
			</Card>
	);
}

function NoticeRow({
	notice,
	showDivider,
}: {
	notice: Notice;
	showDivider: boolean;
}) {
	return (
		<li>
			<a
				href={notice.url}
				target="_blank"
				rel="noopener noreferrer"
				className={`group flex min-h-12 flex-col justify-center gap-2 px-4 py-3.5 text-start text-sm/relaxed transition-colors focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none sm:flex-row sm:items-center sm:gap-4 sm:px-5 ${NOTICE_ROW_TINTS[notice.type]}`}>
				<span className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center">
					<IconFileText
						className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary sm:mt-0"
						aria-hidden
					/>
					<span className="min-w-0 flex-1 text-foreground group-hover:underline group-hover:decoration-primary/60 group-hover:underline-offset-4">
						{notice.title}
					</span>
					<IconArrowUpRight
						className="mt-0.5 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:text-primary group-hover:opacity-100 group-focus-visible:opacity-100 sm:hidden"
						aria-hidden
					/>
				</span>
				<div className="flex items-center gap-2.5 ps-6.5 sm:contents">
					<span className="sm:w-32 sm:shrink-0">
						<span
							className={`inline-flex h-6 w-fit shrink-0 items-center rounded-sm border px-2 py-0.5 text-[11px] font-semibold tracking-wider whitespace-nowrap uppercase ${NOTICE_TYPE_STYLES[notice.type]}`}>
							{notice.type}
						</span>
					</span>
					<span className="text-xs text-muted-foreground tabular-nums sm:w-28 sm:shrink-0 sm:text-end sm:text-[13px]">
						{notice.date || "—"}
					</span>
				</div>
				<IconArrowUpRight
					className="hidden size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:text-primary group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
					aria-hidden
				/>
			</a>
			{showDivider && <Separator />}
		</li>
	);
}

function NoticeListSkeleton({ count }: { count: number }) {
	return (
		<div className="space-y-4 p-4">
			{Array.from({ length: count }, (_, i) => (
				<div key={i} className="flex items-center gap-3">
					<Skeleton className="h-4 flex-1" />
					<Skeleton className="h-5 w-24 shrink-0 rounded-sm" />
					<Skeleton className="h-4 w-20 shrink-0" />
				</div>
			))}
		</div>
	);
}

function parseNoticeDate(raw?: string): number | null {
	const value = raw?.trim();
	if (!value || value === "—") return null;
	const dmy = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(value);
	if (dmy) {
		const time = new Date(
			Number(dmy[3]),
			Number(dmy[2]) - 1,
			Number(dmy[1]),
		).getTime();
		return Number.isNaN(time) ? null : time;
	}
	const parsed = Date.parse(value);
	return Number.isNaN(parsed) ? null : parsed;
}

function NoticesSection({
	items,
	q,
	onQueryChange,
	typeFilter,
	onTypeFilterChange,
}: {
	items: Notice[] | null;
	q: string;
	onQueryChange: (value: string) => void;
	typeFilter: "All" | NoticeType;
	onTypeFilterChange: (value: "All" | NoticeType) => void;
}) {
	const searchId = useId();
	const [sort, setSort] = useState<NoticeSort | null>(null);

	const toggleSort = (field: NoticeSortField) => {
		const firstDir: SortDirection = field === "date" ? "desc" : "asc";
		setSort((prev) => {
			if (prev?.field !== field) {
				return { field, dir: firstDir };
			}
			if (prev.dir === firstDir) {
				return { field, dir: firstDir === "asc" ? "desc" : "asc" };
			}
			return null;
		});
	};

	const shown = useMemo(() => {
		if (!items) return [];
		const query = q.trim().toLowerCase();
		const filtered = items.filter((n) => {
			if (typeFilter !== "All" && n.type !== typeFilter) return false;
			return query ? n.title.toLowerCase().includes(query) : true;
		});
		if (!sort) return filtered;

		return [...filtered].sort((a, b) => {
			if (sort.field === "type") {
				const cmp = a.type.localeCompare(b.type);
				return sort.dir === "asc" ? cmp : -cmp;
			}
			const ta = parseNoticeDate(a.date);
			const tb = parseNoticeDate(b.date);
			if (ta === null && tb === null) return 0;
			if (ta === null) return 1;
			if (tb === null) return -1;
			return sort.dir === "asc" ? ta - tb : tb - ta;
		});
	}, [items, q, typeFilter, sort]);

	const listState =
		items === null ? "loading" : shown.length === 0 ? "empty" : "list";

	const listContent =
		listState === "loading" ? (
			<NoticeListSkeleton count={8} />
		) : listState === "empty" ? (
			<div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-10 text-center">
				<p className="text-sm font-medium text-foreground">
					No matching notices found
				</p>
				<p className="text-xs text-muted-foreground">
					Try a shorter keyword or reset the type filter to see all items.
				</p>
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						onQueryChange("");
						onTypeFilterChange("All");
					}}>
					Reset filters
				</Button>
			</div>
		) : (
			<ul className="pb-2">
				{shown.map((notice, i) => (
					<NoticeRow
						key={`${notice.url}-${i}`}
						notice={notice}
						showDivider={i < shown.length - 1}
					/>
				))}
			</ul>
		);

	return (
		<Card
			size="sm"
			className="h-full min-h-0 flex-1 gap-0 pt-4 pb-0 [--card-spacing:--spacing(4)] sm:[--card-spacing:--spacing(5)]">
			<CardHeader className="pb-3.5">
				<div className="flex items-center justify-between gap-3">
					<CardTitle className="flex shrink-0 items-center gap-2 text-base font-semibold tracking-normal normal-case sm:text-[17px]">
						<IconBell className="size-4.5 text-primary" aria-hidden />
						<span>Latest Notices</span>
					</CardTitle>

					<div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:max-w-md">
						<div className="relative min-w-0 flex-1">
							<label htmlFor={searchId} className="sr-only">
								Search notices, letters, and forms
							</label>
							<IconSearch
								className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
								aria-hidden
							/>
							<Input
								id={searchId}
								type="text"
								role="searchbox"
								className="ps-8.5 pe-8 text-base md:text-sm"
								placeholder="Search notices…"
								value={q}
								onChange={(e) => onQueryChange(e.target.value)}
							/>
							{q && (
								<Tooltip>
									<TooltipTrigger
										render={
											<button
												type="button"
												onClick={() => onQueryChange("")}
												aria-label="Clear search"
												className="absolute end-1.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none">
												<IconX className="size-3.5" aria-hidden />
											</button>
										}
									/>
									<TooltipContent>Clear search</TooltipContent>
								</Tooltip>
							)}
						</div>

						<DropdownMenu>
							<Tooltip>
								<TooltipTrigger
									render={
										<DropdownMenuTrigger
											render={
												<Button
													variant={typeFilter === "All" ? "outline" : "secondary"}
													size="icon-sm"
													className="relative shrink-0 data-open:bg-accent data-open:text-accent-foreground"
													aria-label={
														typeFilter === "All"
															? "Filter notices by type"
															: `Filtered by ${typeFilter}`
													}
												/>
											}>
											<IconFilter className="size-4" aria-hidden />
											{typeFilter !== "All" && (
												<span
													className={`absolute top-1.5 end-1.5 size-1.5 rounded-full ${NOTICE_DOT_STYLES[typeFilter]}`}
													aria-hidden
												/>
											)}
										</DropdownMenuTrigger>
									}
								/>
								<TooltipContent>
									{typeFilter === "All"
										? "Filter by type"
										: `Filter: ${typeFilter}`}
								</TooltipContent>
							</Tooltip>
							<DropdownMenuContent
								align="end"
								sideOffset={6}
								className="min-w-44">
								<DropdownMenuGroup>
									<DropdownMenuLabel>Notice type</DropdownMenuLabel>
									<DropdownMenuRadioGroup
										aria-label="Filter by notice type"
										value={typeFilter}
										onValueChange={(value) => {
											if (
												value === "All" ||
												value === "Announcement" ||
												value === "Letter" ||
												value === "Application"
											) {
												onTypeFilterChange(value);
											}
										}}>
										{(["All", ...NOTICE_TYPES] as const).map((option) => (
											<DropdownMenuRadioItem
												key={option}
												value={option}
												closeOnClick>
												<span
													className={`size-1.5 rounded-full ${
														option === "All"
															? "bg-muted-foreground/60"
															: NOTICE_DOT_STYLES[option]
													}`}
													aria-hidden
												/>
												<span>{option}</span>
											</DropdownMenuRadioItem>
										))}
									</DropdownMenuRadioGroup>
								</DropdownMenuGroup>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</div>
				<p className="sr-only" role="status" aria-live="polite">
					{items === null
						? "Loading notices"
						: `${shown.length} ${shown.length === 1 ? "notice" : "notices"} shown`}
				</p>
			</CardHeader>

			<Separator />

			<div className="hidden items-center gap-4 border-b bg-muted/40 px-5 py-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase sm:flex">
				<span className="min-w-0 flex-1">Notice</span>
				<button
					type="button"
					onClick={() => toggleSort("type")}
					aria-label={`Sort by type${sort?.field === "type" ? ` (${sort.dir === "asc" ? "ascending" : "descending"})` : ""}`}
					className={`inline-flex w-32 shrink-0 items-center gap-1 rounded-sm text-start uppercase transition-colors hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none ${
						sort?.field === "type" ? "text-foreground" : ""
					}`}>
					<span>Type</span>
					{sort?.field === "type" ? (
						sort.dir === "asc" ? (
							<IconArrowUp className="size-3.5" aria-hidden />
						) : (
							<IconArrowDown className="size-3.5" aria-hidden />
						)
					) : (
						<IconArrowsSort className="size-3.5 opacity-60" aria-hidden />
					)}
				</button>
				<button
					type="button"
					onClick={() => toggleSort("date")}
					aria-label={`Sort by date${sort?.field === "date" ? ` (${sort.dir === "asc" ? "ascending" : "descending"})` : ""}`}
					className={`inline-flex w-28 shrink-0 items-center justify-end gap-1 rounded-sm uppercase transition-colors hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none ${
						sort?.field === "date" ? "text-foreground" : ""
					}`}>
					<span>Date</span>
					{sort?.field === "date" ? (
						sort.dir === "asc" ? (
							<IconArrowUp className="size-3.5" aria-hidden />
						) : (
							<IconArrowDown className="size-3.5" aria-hidden />
						)
					) : (
						<IconArrowsSort className="size-3.5 opacity-60" aria-hidden />
					)}
				</button>
				<span className="size-4 shrink-0" aria-hidden />
			</div>

			<CardContent className="relative min-h-0 flex-1 px-0">
				<div className="lg:absolute lg:inset-0">
					<ScrollArea className="h-[max(22rem,calc(100dvh-18.5rem))] md:h-96 lg:h-full [&_[data-slot=scroll-area-viewport]]:scroll-fade-b [&_[data-slot=scroll-area-viewport]]:overscroll-contain">
						{listContent}
					</ScrollArea>
				</div>
			</CardContent>
		</Card>
	);
}

function subscribeDesktop(onStoreChange: () => void) {
	const media = window.matchMedia(DESKTOP_MEDIA_QUERY);
	media.addEventListener("change", onStoreChange);
	return () => media.removeEventListener("change", onStoreChange);
}

function getDesktopSnapshot() {
	return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function useIsDesktop(): boolean {
	return useSyncExternalStore(
		subscribeDesktop,
		getDesktopSnapshot,
		() => true,
	);
}

function PortalLoader() {
	return (
		<div
			role="status"
			aria-live="polite"
			aria-label="Loading"
			className="flex min-h-dvh items-center justify-center bg-background text-foreground">
			<span className="sr-only">Loading…</span>
			<IconLoader2
				className="size-6 text-primary motion-safe:animate-spin"
				aria-hidden
			/>
		</div>
	);
}

/* ---------- Page ---------- */

type AppRoute =
	| "home"
	| "signin"
	| "student-dashboard"
	| "syllabus"
	| "syllabus-non-aicte-4yr"
	| "syllabus-non-aicte-ug"
	| "syllabus-non-aicte-pg"
	| "syllabus-aicte-ug"
	| "syllabus-aicte-pg"
	| "syllabus-bpharm-ncahp"
	| "syllabus-btech-nep"
	| "syllabus-bvoc"
	| "syllabus-ccptr"
	| "syllabus-inhouse-ug"
	| "syllabus-inhouse-pg"
	| "cdp"
	| "cdp-student-login"
	| "cdp-partner-login"
	| "cdp-admin-login"
	| "cdp-courses"
	| "cdp-exam"
	| "tnd"
	| "routine";

function getRouteFromLocation(): AppRoute {
	if (typeof window === "undefined") return "home";
	if (/^\/(student|dashboard)(\/.*)?$/i.test(window.location.pathname)) {
		return "student-dashboard";
	}
	if (/^\/syllabus\/non-aicte-4yr\/?$/i.test(window.location.pathname)) {
		return "syllabus-non-aicte-4yr";
	}
	if (/^\/syllabus\/non-aicte-ug\/?$/i.test(window.location.pathname)) {
		return "syllabus-non-aicte-ug";
	}
	if (/^\/syllabus\/non-aicte-pg\/?$/i.test(window.location.pathname)) {
		return "syllabus-non-aicte-pg";
	}
	if (/^\/syllabus\/aicte-ug\/?$/i.test(window.location.pathname)) {
		return "syllabus-aicte-ug";
	}
	if (/^\/syllabus\/aicte-pg\/?$/i.test(window.location.pathname)) {
		return "syllabus-aicte-pg";
	}
	if (/^\/syllabus\/bpharm-ncahp-2026\/?$/i.test(window.location.pathname)) {
		return "syllabus-bpharm-ncahp";
	}
	if (/^\/syllabus\/btech-nep-2026\/?$/i.test(window.location.pathname)) {
		return "syllabus-btech-nep";
	}
	if (/^\/syllabus\/bvoc\/?$/i.test(window.location.pathname)) {
		return "syllabus-bvoc";
	}
	if (/^\/syllabus\/ccptr\/?$/i.test(window.location.pathname)) {
		return "syllabus-ccptr";
	}
	if (/^\/syllabus\/inhouse-pg\/?$/i.test(window.location.pathname)) {
		return "syllabus-inhouse-pg";
	}
	if (/^\/syllabus\/inhouse-ug\/?$/i.test(window.location.pathname)) {
		return "syllabus-inhouse-ug";
	}
	if (/^\/cdp\/student-login\/?$/i.test(window.location.pathname)) {
		return "cdp-student-login";
	}
	if (/^\/cdp\/partner-login\/?$/i.test(window.location.pathname)) {
		return "cdp-partner-login";
	}
	if (/^\/cdp\/admin-login\/?$/i.test(window.location.pathname)) {
		return "cdp-admin-login";
	}
	if (/^\/cdp\/courses\/?$/i.test(window.location.pathname)) {
		return "cdp-courses";
	}
	if (/^\/cdp\/exam\/?$/i.test(window.location.pathname)) {
		return "cdp-exam";
	}
	if (/^\/cdp\/?$/i.test(window.location.pathname)) {
		return "cdp";
	}
	if (/^\/tnd\/?$/i.test(window.location.pathname)) {
		return "tnd";
	}
	if (/^\/(routine|routine\.html)\/?$/i.test(window.location.pathname)) {
		return "routine";
	}
	if (/^\/(syllabus|new_syllabus\.html)\/?$/i.test(window.location.pathname)) {
		return "syllabus";
	}
	if (
		/^\/(signin|login|portal)\/?$/i.test(window.location.pathname) ||
		window.location.hash === "#portal"
	) {
		return "signin";
	}
	return "home";
}

export default function MakautHome() {
	const isDesktop = useIsDesktop();
	const [route, setRoute] = useState<AppRoute>(getRouteFromLocation);
	const [activeTab, setActiveTab] = useState<MainTab>("services");
	const [notices, setNotices] = useState<Notice[] | null>(null);
	const [fontsLoaded, setFontsLoaded] = useState(
		() => typeof document === "undefined" || !("fonts" in document),
	);
	const [noticeCapElapsed, setNoticeCapElapsed] = useState(false);
	const [q, setQ] = useState("");
	const [typeFilter, setTypeFilter] = useState<"All" | NoticeType>("All");
	const [theme, setTheme] = useState<Theme>(() => {
		const initial = getInitialTheme();
		if (typeof document !== "undefined") {
			applyThemeClass(initial);
		}
		return initial;
	});

	const themeTimerRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (themeTimerRef.current !== null) {
				window.clearTimeout(themeTimerRef.current);
			}
		};
	}, []);

	useEffect(() => {
		if (!document.documentElement.classList.contains(theme)) {
			applyThemeClass(theme);
		}
	}, [theme]);

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (event: MediaQueryListEvent) => {
			try {
				if (localStorage.getItem(THEME_STORAGE_KEY)) return;
			} catch {
				// Ignore storage access errors.
			}
			setTheme(event.matches ? "dark" : "light");
		};
		media.addEventListener("change", handleChange);
		return () => media.removeEventListener("change", handleChange);
	}, []);

	useEffect(() => {
		let cancelled = false;
		const capTimer = window.setTimeout(() => {
			if (!cancelled) {
				setFontsLoaded(true);
				setNoticeCapElapsed(true);
			}
		}, 1200);

		const fonts = document.fonts;
		if (fonts) {
			Promise.all([
				fonts.load('400 16px "Geist Variable"', "Makaut"),
				fonts.load('500 16px "Geist Variable"', "Makaut"),
				fonts.load('600 16px "Geist Variable"', "Makaut"),
				fonts.ready,
			])
				.catch(() => undefined)
				.finally(() => {
					if (!cancelled) setFontsLoaded(true);
				});
		}

		return () => {
			cancelled = true;
			window.clearTimeout(capTimer);
		};
	}, []);

	useEffect(() => {
		const controller = new AbortController();

		// Keep the API token on the server: call your own /api/notices route.
		fetch("/api/notices", {
			headers: { Accept: "application/json" },
			signal: controller.signal,
		})
			.then((r) =>
				r.ok
					? (r.json() as Promise<NoticeApiResponse>)
					: Promise.reject(r.status),
			)
			.then((d) => {
				const liveNotices: Notice[] = d.data
					.filter((n) => Number(n.status) === 1)
					.map((n) => ({
						date: n.notice_date,
						title: n.title,
						url: n.file_url,
						type: "Announcement",
					}));
				setNotices(mergeNotices(liveNotices));
			})
			.catch((err: unknown) => {
				if (err instanceof DOMException && err.name === "AbortError") return;
				setNotices(FALLBACK_NOTICES);
			});

		return () => controller.abort();
	}, []);

	const toggleTheme = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		try {
			localStorage.setItem(THEME_STORAGE_KEY, next);
		} catch {
			// Ignore storage access errors.
		}

		if (
			typeof document !== "undefined" &&
			typeof document.startViewTransition === "function"
		) {
			const restore = suppressTransitionsOnce();
			const transition = document.startViewTransition(() => {
				applyThemeClass(next, { suppressTransitions: false });
				flushSync(() => setTheme(next));
				void document.body?.offsetHeight;
			});
			transition.ready.catch(() => undefined);
			transition.finished.catch(() => undefined).finally(restore);
			return;
		}

		const root = document.documentElement;
		root.classList.add("theme-transition");
		if (themeTimerRef.current !== null) {
			window.clearTimeout(themeTimerRef.current);
		}
		applyThemeClass(next, { suppressTransitions: false });
		setTheme(next);
		themeTimerRef.current = window.setTimeout(() => {
			root.classList.remove("theme-transition");
			themeTimerRef.current = null;
		}, 270);
	};

	useEffect(() => {
		const syncRoute = () => setRoute(getRouteFromLocation());
		window.addEventListener("popstate", syncRoute);
		window.addEventListener("hashchange", syncRoute);
		return () => {
			window.removeEventListener("popstate", syncRoute);
			window.removeEventListener("hashchange", syncRoute);
		};
	}, []);

	useEffect(() => {
		if (route === "student-dashboard") return;
		const pageName =
			route === "signin"
				? "Sign In"
				: route === "syllabus-non-aicte-4yr"
					? "4-Year UG Syllabus (Non-AICTE)"
					: route === "syllabus-non-aicte-ug"
						? "Non-AICTE UG Syllabus"
						: route === "syllabus-non-aicte-pg"
							? "Non-AICTE PG Syllabus"
						: route === "syllabus-aicte-ug"
							? "AICTE UG Syllabus"
							: route === "syllabus-aicte-pg"
								? "AICTE PG Syllabus"
					: route === "syllabus-bpharm-ncahp"
						? "B.Pharm & NCAHP Syllabus"
						: route === "syllabus-btech-nep"
							? "B.Tech (1st Year) NEP 2020 Syllabus"
							: route === "syllabus-bvoc"
								? "B.Voc Syllabus"
								: route === "syllabus-ccptr"
									? "CCPTR Syllabus"
									: route === "syllabus-inhouse-pg"
										? "Inhouse PG Syllabus"
										: route === "syllabus-inhouse-ug"
											? "Inhouse UG Syllabus"
							: route === "cdp-student-login"
								? "CDP Student Login"
								: route === "cdp-partner-login"
									? "CDP Partner Login"
									: route === "cdp-admin-login"
										? "CDP Administrator Login"
										: route === "cdp-courses"
										? "CDP Courses Offered"
										: route === "cdp-exam"
											? "CDP Online Examination"
											: route === "cdp"
								? "Certificate, Diploma & PGD Courses"
								: route === "tnd"
									? "Transcript, Duplicate Grade Card & Verification"
									: route === "routine"
										? "Examination Routine"
										: route === "syllabus"
									? "New Syllabus"
									: "Examination System";
		document.title = `${pageName} — Maulana Abul Kalam Azad University of Technology, West Bengal`;
	}, [route]);

	const navigateTo = (next: AppRoute) => {
		const targetPath =
			next === "signin"
				? "/signin"
				: next === "student-dashboard"
					? "/student"
					: next === "syllabus-non-aicte-4yr"
						? "/syllabus/non-aicte-4yr"
						: next === "syllabus-non-aicte-ug"
							? "/syllabus/non-aicte-ug"
							: next === "syllabus-non-aicte-pg"
								? "/syllabus/non-aicte-pg"
							: next === "syllabus-aicte-ug"
								? "/syllabus/aicte-ug"
								: next === "syllabus-aicte-pg"
									? "/syllabus/aicte-pg"
						: next === "syllabus-bpharm-ncahp"
							? "/syllabus/bpharm-ncahp-2026"
							: next === "syllabus-btech-nep"
								? "/syllabus/btech-nep-2026"
								: next === "syllabus-bvoc"
									? "/syllabus/bvoc"
									: next === "syllabus-ccptr"
										? "/syllabus/ccptr"
										: next === "syllabus-inhouse-pg"
											? "/syllabus/inhouse-pg"
											: next === "syllabus-inhouse-ug"
												? "/syllabus/inhouse-ug"
								: next === "cdp-student-login"
									? "/cdp/student-login"
									: next === "cdp-partner-login"
										? "/cdp/partner-login"
										: next === "cdp-admin-login"
											? "/cdp/admin-login"
											: next === "cdp-courses"
											? "/cdp/courses"
											: next === "cdp-exam"
												? "/cdp/exam"
												: next === "cdp"
									? "/cdp"
									: next === "tnd"
										? "/tnd"
										: next === "routine"
											? "/routine"
											: next === "syllabus"
										? "/syllabus"
										: "/";
		if (
			window.location.pathname !== targetPath ||
			window.location.hash !== ""
		) {
			window.history.pushState(null, "", targetPath);
		}
		setRoute(next);
	};

	const servicesGrid = (
		<div className="grid gap-3.5 sm:grid-cols-2 lg:h-full lg:auto-rows-fr lg:grid-cols-3 lg:gap-4">
			{[PORTAL_SERVICE, ...SERVICES].map((s) => (
				<ServiceCard
					key={s.title}
					s={s}
					onNavigate={
						s.href === "/signin"
							? () => navigateTo("signin")
							: s.href === "/syllabus"
								? () => navigateTo("syllabus")
								: s.href === "/cdp"
									? () => navigateTo("cdp")
									: s.href === "/tnd"
										? () => navigateTo("tnd")
										: s.href === "/routine"
											? () => navigateTo("routine")
											: undefined
					}
				/>
			))}
		</div>
	);

	const noticesCard = (
		<NoticesSection
			items={notices}
			q={q}
			onQueryChange={setQ}
			typeFilter={typeFilter}
			onTypeFilterChange={setTypeFilter}
		/>
	);

	const isReady = fontsLoaded && (notices !== null || noticeCapElapsed);

	return !isReady ? (
		<PortalLoader />
	) : route === "student-dashboard" ? (
		<StudentDashboard
			theme={theme}
			onToggleTheme={toggleTheme}
			onSignOut={() => navigateTo("signin")}
		/>
	) : route === "syllabus-inhouse-ug" ? (
		<InhouseUgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-inhouse-pg" ? (
		<InhousePgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-ccptr" ? (
		<CcptrSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-bvoc" ? (
		<BvocSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-btech-nep" ? (
		<BtechNep2026SyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-bpharm-ncahp" ? (
		<BpharmNcahpSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-aicte-pg" ? (
		<AictePgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-aicte-ug" ? (
		<AicteUgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-non-aicte-pg" ? (
		<NonAictePgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-non-aicte-ug" ? (
		<NonAicteUgSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus-non-aicte-4yr" ? (
		<NonAicte4YrSyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackSyllabus={() => navigateTo("syllabus")}
		/>
	) : route === "syllabus" ? (
		<SyllabusPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onOpenNonAicte4Yr={() => navigateTo("syllabus-non-aicte-4yr")}
			onOpenNonAicteUg={() => navigateTo("syllabus-non-aicte-ug")}
			onOpenNonAictePg={() => navigateTo("syllabus-non-aicte-pg")}
			onOpenAicteUg={() => navigateTo("syllabus-aicte-ug")}
			onOpenAictePg={() => navigateTo("syllabus-aicte-pg")}
			onOpenBpharmNcahp={() => navigateTo("syllabus-bpharm-ncahp")}
			onOpenBtechNep2026={() => navigateTo("syllabus-btech-nep")}
			onOpenBvoc={() => navigateTo("syllabus-bvoc")}
			onOpenCcptr={() => navigateTo("syllabus-ccptr")}
			onOpenInhouseUg={() => navigateTo("syllabus-inhouse-ug")}
			onOpenInhousePg={() => navigateTo("syllabus-inhouse-pg")}
		/>
	) : route === "routine" ? (
		<RoutinePage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
		/>
	) : route === "tnd" ? (
		<TndPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
		/>
	) : route === "cdp-exam" ? (
		<CdpExamPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackCdp={() => navigateTo("cdp")}
		/>
	) : route === "cdp-courses" ? (
		<CdpCoursesPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackCdp={() => navigateTo("cdp")}
		/>
	) : route === "cdp-admin-login" ? (
		<CdpPartnerLoginPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackCdp={() => navigateTo("cdp")}
			mode="admin"
		/>
	) : route === "cdp-partner-login" ? (
		<CdpPartnerLoginPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackCdp={() => navigateTo("cdp")}
		/>
	) : route === "cdp-student-login" ? (
		<CdpStudentLoginPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onBackCdp={() => navigateTo("cdp")}
		/>
	) : route === "cdp" ? (
		<CdpPage
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onOpenStudentLogin={() => navigateTo("cdp-student-login")}
			onOpenPartnerLogin={() => navigateTo("cdp-partner-login")}
			onOpenAdminLogin={() => navigateTo("cdp-admin-login")}
			onOpenCourses={() => navigateTo("cdp-courses")}
			onOpenExam={() => navigateTo("cdp-exam")}
		/>
	) : route === "signin" ? (
		<SignInPage
			portalUrl={PORTAL}
			theme={theme}
			onToggleTheme={toggleTheme}
			onBackHome={() => navigateTo("home")}
			onStudentLogin={() => navigateTo("student-dashboard")}
		/>
	) : (
		<div className="flex min-h-dvh flex-col bg-background text-foreground lg:h-[max(52rem,100dvh)]">
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={toggleTheme}
				onNavigateHome={() => navigateTo("home")}
				showUniversityLink
			/>

			<main
				id="main-content"
				className="mx-auto flex w-full max-w-7xl flex-1 flex-col scroll-mt-16 px-4 py-4 sm:px-6 sm:py-5 lg:min-h-0">
				<h1 className="sr-only">MAKAUT Examination Services and Notices</h1>

				{isDesktop ? (
					<div className="flex min-h-0 flex-1 flex-col gap-4 sm:gap-5 lg:grid lg:grid-rows-[minmax(auto,1fr)_minmax(0,1fr)]">
						{servicesGrid}
						{noticesCard}
					</div>
				) : (
					<Tabs
						value={activeTab}
						onValueChange={(value: unknown) => {
							if (value === "services" || value === "notices") {
								setActiveTab(value);
							}
						}}
						className="min-h-0 flex-1 gap-4">
						<TabsList
							aria-label="Services"
							className="group-data-horizontal/tabs:h-9">
							<TabsTrigger value="services" className="gap-1.5 px-3">
								<IconLayoutGrid className="size-3.5" aria-hidden />
								<span>Services</span>
							</TabsTrigger>
							<TabsTrigger value="notices" className="gap-1.5 px-3">
								<IconBell className="size-3.5" aria-hidden />
								<span>Notices</span>
							</TabsTrigger>
						</TabsList>

						<TabsContent value="services" className="flex flex-col gap-4">
							{servicesGrid}
						</TabsContent>

						<TabsContent value="notices" className="flex min-h-0 flex-1 flex-col">
							{noticesCard}
						</TabsContent>
					</Tabs>
				)}
			</main>

			<footer className="border-t bg-muted/20">
				<div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3.5 text-xs text-muted-foreground sm:px-6 sm:text-[13px]">
					<div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
						<p className="font-medium text-foreground/90">
							Maulana Abul Kalam Azad University of Technology, West Bengal{" "}
							<span className="font-normal text-muted-foreground">
								(formerly known as West Bengal University of Technology)
							</span>
						</p>
						<p className="shrink-0">
							© 2026 Maulana Abul Kalam Azad University of Technology . All rights reserved.
						</p>
					</div>
					<div className="flex flex-col gap-1 border-t border-border/50 pt-2.5 text-xs leading-relaxed lg:flex-row lg:items-center lg:justify-between lg:gap-6">
						<p>
							<span className="font-medium text-foreground/80">
								Main Campus:
							</span>{" "}
							NH-12 (Old NH-34) Simhat, Haringhata, Nadia, Pin - 741249, West
							Bengal
						</p>
						<p>
							<span className="font-medium text-foreground/80">
								City office / Office of the Controller of Examinations:
							</span>{" "}
							BF 142, Sector 1, Salt Lake City, Kolkata - 700064
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}
