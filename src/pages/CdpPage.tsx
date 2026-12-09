import { useState } from "react";
import {
	IconBook2,
	IconBuilding,
	IconCalendar,
	IconCertificate,
	IconExternalLink,
	IconFileText,
	IconMail,
	IconSearch,
	IconShieldLock,
	IconUser,
	IconUsersGroup,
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

type NoticeCategory = "All" | "Result" | "Routine" | "Academic Calendar";

interface CdpNotice {
	id: number;
	title: string;
	category: Exclude<NoticeCategory, "All">;
	url: string;
	isNew?: boolean;
}

const CDP_NOTICES: CdpNotice[] = [
	{
		id: 1,
		title: "Notice for Exam Result (Backlog) July-2026",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_july_2026_NOTICE_CoE.pdf",
		isNew: true,
	},
	{
		id: 2,
		title:
			"Notice for Backlog Exam Routine of Certificate, Diploma, PG Diploma Courses June-2026",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_JUNE_2026.pdf",
		isNew: true,
	},
	{
		id: 3,
		title: "Notice for Exam Result December-2025",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_dec_2025_NOTICE_CoE.pdf",
	},
	{
		id: 4,
		title:
			"Notice for Exam Routine of Certificate, Diploma, PG Diploma Courses December-2025",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_DEC_2025.pdf",
	},
	{
		id: 5,
		title: "Notice for Exam Result June-2025",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_june_2025_NOTICE_CoE.pdf",
	},
	{
		id: 6,
		title:
			"Notice for Exam Routine of Certificate, Diploma, PG Diploma Courses June-2025",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_JUNE_2025.pdf",
	},
	{
		id: 7,
		title: "Notice for Exam Result December-2024",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_feb_2025_NOTICE_CoE.pdf",
	},
	{
		id: 8,
		title:
			"Notice for Exam Routine of Certificate, Diploma, PG Diploma Courses Jan-2025",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_JAN_2025.pdf",
	},
	{
		id: 9,
		title: "Notice for Exam Result July-2024",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_july_2024_NOTICE_CoE.pdf",
	},
	{
		id: 10,
		title:
			"Notice for 1st Semester Exam Routine of Certificate, Diploma, PG Diploma Courses July-2024",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_JULY_2024.pdf",
	},
	{
		id: 11,
		title: "Notice for Exam Result June-2024",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_june_2024_NOTICE_CoE.pdf",
	},
	{
		id: 12,
		title:
			"Notice for Exam Routine of Certificate, Diploma, PG Diploma Courses June-2024",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_JUNE_2024.pdf",
	},
	{
		id: 13,
		title:
			"Notice for Updated CDP Academic Calendar for 1st Semester January 2024 - July 2024",
		category: "Academic Calendar",
		url: "https://makautwb.in.net/cdp/docs/Upd_CDP_Academic_Calendar_Jan_2024-july_2024.pdf",
		isNew: true,
	},
	{
		id: 14,
		title:
			"Notice for Exam Result of George Telegraph Training Institute for April Session (4th Semester), 2024",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_APR_2024_NOTICE_CoE.pdf",
	},
	{
		id: 15,
		title:
			"Notice for Special Session (April 2022-March 2023) of CDP Fourth Semester Examination, March-2024",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_EXAM_Routine_April_2023_4TH_SEM_NOTICE_CoE.pdf",
	},
	{
		id: 16,
		title:
			"Notice for Exam Result of Post Graduate Diploma in Banking & Finance Analytics (1st Semester)",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_bnk_Exam_result_dec_2023_sem1_CoE.pdf",
	},
	{
		id: 17,
		title: "Notice for Exam Result December 2023",
		category: "Result",
		url: "https://makautwb.in.net/cdp/docs/CDP_Exam_result_dec_2023_NOTICE_CoE.pdf",
	},
	{
		id: 18,
		title:
			"Notice for re-schedule Exam Routine of Certificate, Diploma, PG Diploma Courses December-2023 of 27-12-2023",
		category: "Routine",
		url: "https://makautwb.in.net/cdp/docs/CDP_ROUTINE_DEC_2023_reschedule.pdf",
	},
	{
		id: 19,
		title: "Notice for CDP Academic Calendar January 2024 - December 2024",
		category: "Academic Calendar",
		url: "https://makautwb.in.net/cdp/docs/CDP_Academic_Calendar_Jan_2024-Dec_2024.pdf",
	},
];

const QUICK_LINKS = [
	{
		title: "Go to Exam",
		description: "Open the online examination platform for CDP candidates.",
		url: "https://mwbexams.in.net/oep",
		icon: IconCertificate,
		isNew: true,
	},
	{
		title: "Student Login",
		description: "Sign in to view enrolment, routines, and student services.",
		url: "https://makautwb.in.net/cdp/inputs/stulogin.aspx",
		icon: IconUser,
	},
	{
		title: "Institute Login",
		description: "Partner training centre and college administration sign-in.",
		url: "https://makautwb.in.net/cdp/inputs/comlogin.aspx",
		icon: IconBuilding,
	},
	{
		title: "Courses Offered",
		description: "Browse approved Certificate, Diploma, and PGD syllabi.",
		url: "https://makautwb.in.net/cdp/inputs/cdpsylshow.aspx",
		icon: IconBook2,
	},
	{
		title: "CCPTR Website",
		description: "Centre for Collaborative Programs, Training and Research.",
		url: "https://ccptr.makautwb.net/",
		icon: IconUsersGroup,
	},
	{
		title: "Admin Login",
		description: "University CDP administrative management console.",
		url: "https://makautwb.in.net/cdp/inputs/admlogin.aspx",
		icon: IconShieldLock,
	},
] as const;

interface CdpPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onOpenStudentLogin: () => void;
	onOpenPartnerLogin: () => void;
	onOpenAdminLogin: () => void;
	onOpenCourses: () => void;
	onOpenExam: () => void;
}

export function CdpPage({
	theme,
	onToggleTheme,
	onBackHome,
	onOpenStudentLogin,
	onOpenPartnerLogin,
	onOpenAdminLogin,
	onOpenCourses,
	onOpenExam,
}: CdpPageProps) {
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState<NoticeCategory>("All");

	const normalizedQuery = query.trim().toLowerCase();
	const filteredNotices = CDP_NOTICES.filter((notice) => {
		if (category !== "All" && notice.category !== category) return false;
		if (
			normalizedQuery &&
			!`${notice.title} ${notice.category}`
				.toLowerCase()
				.includes(normalizedQuery)
		) {
			return false;
		}
		return true;
	});

	const resetFilters = () => {
		setQuery("");
		setCategory("All");
	};

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#cdp-main-content"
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
				id="cdp-main-content"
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
							<BreadcrumbPage>Certificate / Diploma / PGD Courses</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-1">
						<h1 className="font-heading text-2xl font-semibold tracking-tight">
							Certificate, Diploma &amp; PGD Courses
						</h1>
						<p className="text-sm text-muted-foreground">
							Examinations, student and institute sign-in, course listings, and
							official notices.
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						className="w-fit"
						render={
							<a href="mailto:cdpmakautwb@gmail.com">
								<IconMail className="size-4" aria-hidden />
								<span>cdpadmin@makautwb.in.net</span>
							</a>
						}
					/>
				</section>

				<section aria-labelledby="cdp-quick-access-heading" className="space-y-2.5">
					<h2
						id="cdp-quick-access-heading"
						className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Services &amp; Sign-In
					</h2>
					<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{QUICK_LINKS.map((item) => {
							const Icon = item.icon;
							const isStudentLogin = item.title === "Student Login";
							const isPartnerLogin = item.title === "Institute Login";
							const isAdminLogin = item.title === "Admin Login";
							const isCourses = item.title === "Courses Offered";
							const isExam = item.title === "Go to Exam";
							const internalHref = isStudentLogin
								? "/cdp/student-login"
								: isPartnerLogin
									? "/cdp/partner-login"
									: isAdminLogin
										? "/cdp/admin-login"
										: isCourses
											? "/cdp/courses"
											: isExam
												? "/cdp/exam"
												: null;
							return (
								<a
									key={item.title}
									href={internalHref ?? item.url}
									{...(internalHref
										? {
												onClick: (e) => {
													e.preventDefault();
													if (isStudentLogin) {
														onOpenStudentLogin();
													} else if (isPartnerLogin) {
														onOpenPartnerLogin();
													} else if (isAdminLogin) {
														onOpenAdminLogin();
													} else if (isCourses) {
														onOpenCourses();
													} else {
														onOpenExam();
													}
												},
											}
										: {
												target: "_blank",
												rel: "noopener noreferrer",
											})}
									className="group flex items-start gap-3 rounded-lg border bg-card p-3.5 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
									<div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
										<Icon className="size-4.5" aria-hidden />
									</div>
									<div className="min-w-0 flex-1 space-y-1">
										<div className="flex items-center justify-between gap-2">
											<span className="flex items-center gap-2 text-sm font-semibold text-foreground">
												<span>{item.title}</span>
												{"isNew" in item && item.isNew ? (
													<Badge variant="default" className="h-4 px-1.5 text-[10px]">
														New
													</Badge>
												) : null}
											</span>
											<IconExternalLink
												className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
												aria-hidden
											/>
										</div>
										<p className="text-xs leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									</div>
								</a>
							);
						})}
					</div>
				</section>

				<section aria-labelledby="cdp-notices-heading" className="space-y-3">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<div className="relative flex-1">
							<IconSearch
								className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
								aria-hidden
							/>
							<Input
								type="search"
								placeholder="Search CDP notices, exam routines, or results…"
								aria-label="Search CDP notices"
								className="h-9 ps-9 pe-9 text-sm"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
							/>
							{query ? (
								<button
									type="button"
									aria-label="Clear notice search"
									onClick={() => setQuery("")}
									className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground">
									<IconX className="size-3.5" aria-hidden />
								</button>
							) : null}
						</div>

						<div
							role="group"
							aria-label="Filter notices by category"
							className="flex flex-wrap items-center gap-1.5">
							{(
								["All", "Result", "Routine", "Academic Calendar"] as const
							).map((cat) => (
								<Button
									key={cat}
									type="button"
									size="sm"
									variant={category === cat ? "default" : "outline"}
									onClick={() => setCategory(cat)}>
									{cat}
								</Button>
							))}
						</div>
					</div>

					<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
						<CardHeader className="flex-row items-center justify-between gap-3 py-3.5">
							<CardTitle id="cdp-notices-heading" className="text-sm font-semibold">
								Official Notices
							</CardTitle>
							<Button
								variant="ghost"
								size="xs"
								render={
									<a
										href="https://makautwb.in.net/cdp/inputs/cdpannounce.aspx"
										target="_blank"
										rel="noopener noreferrer">
										<span>More notices</span>
										<IconExternalLink className="size-3.5" aria-hidden />
									</a>
								}
							/>
						</CardHeader>
						<Separator />
						<CardContent className="px-0">
							{filteredNotices.length === 0 ? (
								<div className="space-y-3 py-10 text-center">
									<p className="text-sm text-muted-foreground">
										No notices match your search or category filter.
									</p>
									<Button
										type="button"
										variant="outline"
										size="sm"
										onClick={resetFilters}>
										Reset filters
									</Button>
								</div>
							) : (
								<ul className="divide-y">
									{filteredNotices.map((notice) => (
										<li
											key={notice.id}
											className="transition-colors even:bg-muted/25 hover:bg-muted/45">
											<a
												href={notice.url}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center justify-between gap-4 px-5 py-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
												<div className="flex min-w-0 items-center gap-3">
													{notice.category === "Academic Calendar" ? (
														<IconCalendar
															className="size-4 shrink-0 text-muted-foreground"
															aria-hidden
														/>
													) : (
														<IconFileText
															className="size-4 shrink-0 text-muted-foreground"
															aria-hidden
														/>
													)}
													<span className="font-medium text-foreground">
														{notice.title}
													</span>
												</div>
												<div className="flex shrink-0 items-center gap-2">
													{notice.isNew ? (
														<Badge
															variant="default"
															className="h-5 px-1.5 text-[10px]">
															New
														</Badge>
													) : null}
													<Badge
														variant="secondary"
														className="h-5 px-2 text-[11px] font-normal">
														{notice.category}
													</Badge>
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
				</section>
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
