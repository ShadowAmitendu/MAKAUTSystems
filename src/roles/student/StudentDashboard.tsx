import { useEffect, useState } from "react";
import {
	IconChevronRight,
	IconLoader2,
	IconMoon,
	IconSun,
} from "@tabler/icons-react";
import { AppSidebar } from "@/components/app-sidebar";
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
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import {
	readPersistedState,
	usePersistedState,
	writePersistedState,
} from "@/lib/persisted-state";
import { renderStudentSubpage } from "./pages";
import {
	STUDENT_FORM_GROUPS,
	STUDENT_PAGE_TITLES,
	getStudentDetailFromPath,
	getStudentNavFromPath,
	getStudentPath,
	type StudentNavId,
} from "@/roles/student/student-nav";

interface StudentDashboardProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onSignOut: () => void;
}

export function StudentDashboard({
	theme,
	onToggleTheme,
	onSignOut,
}: StudentDashboardProps) {
	const [sidebarOpen, setSidebarOpen] = usePersistedState("sidebar:open", true);
	const [activeItem, setActiveItem] = useState<StudentNavId>(() => {
		if (typeof window === "undefined") return "dashboard";
		const fromUrl = getStudentNavFromPath(window.location.pathname);
		if (fromUrl !== "dashboard") return fromUrl;
		const saved = readPersistedState<{
			item: StudentNavId;
			detail: { id: string; label: string } | null;
		} | null>("student:last-route", null);
		return saved?.item ?? "dashboard";
	});
	const [detail, setDetail] = useState<{ id: string; label: string } | null>(
		() => {
			if (typeof window === "undefined") return null;
			const slug = getStudentDetailFromPath(window.location.pathname);
			if (slug) return { id: slug, label: slug };
			const fromUrl = getStudentNavFromPath(window.location.pathname);
			if (fromUrl !== "dashboard") return null;
			const saved = readPersistedState<{
				item: StudentNavId;
				detail: { id: string; label: string } | null;
			} | null>("student:last-route", null);
			return saved?.detail ?? null;
		},
	);

	useEffect(() => {
		const targetPath = getStudentPath(activeItem, detail?.id);
		if (window.location.pathname !== targetPath) {
			window.history.replaceState(null, "", targetPath);
		}
	}, [activeItem, detail?.id]);

	useEffect(() => {
		const syncFromUrl = () => {
			const nextItem = getStudentNavFromPath(window.location.pathname);
			const slug = getStudentDetailFromPath(window.location.pathname);
			const nextDetail = slug ? { id: slug, label: slug } : null;
			setActiveItem(nextItem);
			setDetail(nextDetail);
			writePersistedState("student:last-route", {
				item: nextItem,
				detail: nextDetail,
			});
		};
		window.addEventListener("popstate", syncFromUrl);
		return () => window.removeEventListener("popstate", syncFromUrl);
	}, []);

	const navigateStudent = (next: StudentNavId) => {
		const targetPath = getStudentPath(next);
		if (window.location.pathname !== targetPath) {
			window.history.pushState(null, "", targetPath);
		}
		setActiveItem(next);
		setDetail(null);
		writePersistedState("student:last-route", { item: next, detail: null });
	};

	const selectDetail = (next: { id: string; label: string } | null) => {
		const targetPath = getStudentPath(activeItem, next?.id);
		if (window.location.pathname !== targetPath) {
			window.history.pushState(null, "", targetPath);
		}
		setDetail(next);
		writePersistedState("student:last-route", {
			item: activeItem,
			detail: next,
		});
	};

	const activeLabel = STUDENT_PAGE_TITLES[activeItem];
	const activeGroup = STUDENT_FORM_GROUPS.find((group) =>
		group.items.some((item) => item.id === activeItem),
	);

	const [ready, setReady] = useState(() => {
		if (typeof window === "undefined") return true;
		return (
			document.documentElement.getAttribute("data-reduce-motion") === "true" ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		);
	});

	useEffect(() => {
		if (ready) return;
		const timer = window.setTimeout(() => setReady(true), 380);
		return () => window.clearTimeout(timer);
	}, [ready]);

	useEffect(() => {
		const pageTitle = detail
			? `${detail.label} — ${activeLabel}`
			: activeLabel;
		document.title = `${pageTitle} — Maulana Abul Kalam Azad University of Technology, West Bengal`;
	}, [activeLabel, detail]);

	if (!ready) {
		return (
			<div
				role="status"
				aria-live="polite"
				aria-label="Loading Student Workspace"
				className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background text-foreground">
				<IconLoader2
					className="size-6 text-primary motion-safe:animate-spin"
					aria-hidden
				/>
				<p className="text-xs font-medium text-muted-foreground">
					Loading Student Workspace…
				</p>
			</div>
		);
	}

	return (
		<SidebarProvider
			open={sidebarOpen}
			onOpenChange={setSidebarOpen}
			className="animate-in fade-in duration-200 motion-reduce:animate-none">
			<a
				href="#student-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>
			<AppSidebar
				activeItem={activeItem}
				onSelectItem={navigateStudent}
				onSignOut={onSignOut}
			/>
			<SidebarInset className="h-dvh overflow-hidden print:h-auto print:overflow-visible">
				<header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4">
					<div className="flex items-center gap-2">
						<Tooltip>
							<TooltipTrigger render={<SidebarTrigger className="-ml-1" />} />
							<TooltipContent side="right">Toggle sidebar</TooltipContent>
						</Tooltip>
						<Separator
							orientation="vertical"
							className="mr-2 data-vertical:h-4 data-vertical:self-auto"
						/>
						<Breadcrumb>
							<BreadcrumbList>
								{activeItem === "dashboard" ? (
									<BreadcrumbItem>
										<BreadcrumbPage>Dashboard</BreadcrumbPage>
									</BreadcrumbItem>
								) : (
									<>
										<BreadcrumbItem>
											<BreadcrumbLink
												href="/student"
												onClick={(event) => {
													event.preventDefault();
													navigateStudent("dashboard");
												}}>
												Dashboard
											</BreadcrumbLink>
										</BreadcrumbItem>
										{activeGroup && (
											<>
												<BreadcrumbSeparator className="hidden sm:block" />
												<BreadcrumbItem className="hidden sm:block">
													<BreadcrumbLink
														href="/student"
														onClick={(event) => {
															event.preventDefault();
															navigateStudent("dashboard");
														}}>
														{activeGroup.title}
													</BreadcrumbLink>
												</BreadcrumbItem>
											</>
										)}
										<BreadcrumbSeparator />
										<BreadcrumbItem>
											{detail ? (
												<BreadcrumbLink
													href={getStudentPath(activeItem)}
													onClick={(event) => {
														event.preventDefault();
														selectDetail(null);
													}}>
													{activeLabel}
												</BreadcrumbLink>
											) : (
												<BreadcrumbPage>{activeLabel}</BreadcrumbPage>
											)}
										</BreadcrumbItem>
										{detail && (
											<>
												<BreadcrumbSeparator />
												<BreadcrumbItem>
													<BreadcrumbPage>{detail.label}</BreadcrumbPage>
												</BreadcrumbItem>
											</>
										)}
									</>
								)}
							</BreadcrumbList>
						</Breadcrumb>
					</div>
					<div className="flex items-center gap-2">
						<Tooltip>
							<TooltipTrigger
								render={
									<Button
										variant="outline"
										size="icon-sm"
										onClick={onToggleTheme}
										aria-label={
											theme === "dark"
												? "Switch to light mode"
												: "Switch to dark mode"
										}>
										{theme === "dark" ? (
											<IconSun
												className="size-4 transition-transform duration-200 group-hover/button:rotate-12 motion-reduce:transition-none"
												aria-hidden
											/>
										) : (
											<IconMoon
												className="size-4 transition-transform duration-200 group-hover/button:-rotate-12 motion-reduce:transition-none"
												aria-hidden
											/>
										)}
									</Button>
								}
							/>
							<TooltipContent>
								{theme === "dark"
									? "Switch to light mode"
									: "Switch to dark mode"}
							</TooltipContent>
						</Tooltip>
					</div>
				</header>

				<ScrollArea className="min-h-0 flex-1 print:overflow-visible">
					<div className="flex min-h-full flex-col">
						<div
							id="student-main-content"
							tabIndex={-1}
							className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 outline-none sm:p-6">
					{activeItem === "dashboard" ? (
						<>
							<Card size="sm" className="[--card-spacing:--spacing(5)]">
								<CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
									<div>
										<CardTitle className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
											Welcome, Aarav Sen
										</CardTitle>
										<CardDescription className="text-sm">
											Roll 15242723042 · Bachelor of Computer Application (427) ·
											Techno India (Hooghly Campus)
										</CardDescription>
									</div>
									<div className="flex shrink-0 flex-wrap items-center gap-2">
										<Button
											variant="outline"
											size="sm"
											onClick={() => navigateStudent("admit-card")}>
											Admit card
										</Button>
										<Button
											size="sm"
											onClick={() => navigateStudent("results")}>
											View results
										</Button>
									</div>
								</CardHeader>
							</Card>

							<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
								<button
									type="button"
									onClick={() => navigateStudent("ca-marks")}
									className="text-left focus-visible:outline-none">
									<Card
										size="sm"
										className="h-full transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
										<CardHeader>
											<CardDescription>Current Semester</CardDescription>
											<CardTitle className="text-lg">7th Semester</CardTitle>
											<CardDescription className="text-xs">
												Odd 2026–27 · CA &amp; PCA active
											</CardDescription>
										</CardHeader>
									</Card>
								</button>
								<button
									type="button"
									onClick={() => navigateStudent("results")}
									className="text-left focus-visible:outline-none">
									<Card
										size="sm"
										className="h-full transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
										<CardHeader>
											<CardDescription>Cumulative CGPA</CardDescription>
											<CardTitle className="text-lg tabular-nums">
												8.34
											</CardTitle>
											<CardDescription className="text-xs tabular-nums">
												Latest SGPA: 8.72 (6th Sem)
											</CardDescription>
										</CardHeader>
									</Card>
								</button>
								<button
									type="button"
									onClick={() => navigateStudent("mar")}
									className="text-left focus-visible:outline-none">
									<Card
										size="sm"
										className="h-full transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
										<CardHeader>
											<CardDescription>MAR Points</CardDescription>
											<CardTitle className="text-lg tabular-nums">
												75 / 75 pts
											</CardTitle>
											<CardDescription className="text-xs">
												25 pts/yr max · Qualified
											</CardDescription>
										</CardHeader>
									</Card>
								</button>
								<button
									type="button"
									onClick={() => navigateStudent("moocs-honours")}
									className="text-left focus-visible:outline-none">
									<Card
										size="sm"
										className="h-full transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
										<CardHeader>
											<CardDescription>MOOCs Credits</CardDescription>
											<CardTitle className="text-lg tabular-nums">
												6 credits
											</CardTitle>
											<CardDescription className="text-xs">
												2 verified courses (NPTEL / SWAYAM)
											</CardDescription>
										</CardHeader>
									</Card>
								</button>
							</div>

							<div className="grid gap-4 md:grid-cols-2">
								<Card size="sm" className="[--card-spacing:--spacing(5)]">
									<CardHeader>
										<CardTitle className="text-sm font-semibold">
											Your application
										</CardTitle>
									</CardHeader>
									<CardContent className="flex flex-wrap items-center justify-between gap-3">
										<div>
											<p className="font-medium text-foreground">
												Regular Enrollment Form
											</p>
											<p className="text-xs text-muted-foreground">
												7th Semester
											</p>
										</div>
										<div className="flex items-center gap-3">
											<span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
												Completed
											</span>
											<Button
												variant="ghost"
												size="xs"
												onClick={() => navigateStudent("form-preview")}>
												View
											</Button>
										</div>
									</CardContent>
								</Card>

								<Card
									size="sm"
									className="bg-amber-50/70 [--card-spacing:--spacing(5)] dark:bg-amber-950/20">
									<CardHeader>
										<CardTitle className="text-sm font-semibold text-amber-950 dark:text-amber-200">
											Need help?
										</CardTitle>
									</CardHeader>
									<CardContent className="space-y-1.5 text-sm">
										<p className="text-amber-900/90 dark:text-amber-200/80">
											Payment issues:{" "}
											<a
												href="tel:+918282071882"
												className="font-medium underline underline-offset-4 hover:text-foreground">
												+91 8282071882
											</a>
										</p>
										<p className="text-amber-900/90 dark:text-amber-200/80">
											CA4 exam issues:{" "}
											<a
												href="tel:03340585123"
												className="font-medium underline underline-offset-4 hover:text-foreground">
												03340585123
											</a>
										</p>
									</CardContent>
								</Card>
							</div>

							<section aria-label="Forms" className="space-y-3">
								<h2 className="font-heading text-base font-semibold tracking-tight text-foreground">
									Forms
								</h2>
								<div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
									{STUDENT_FORM_GROUPS.map((group) => (
										<Card
											key={group.id}
											size="sm"
											className="h-full gap-0 py-0 [--card-spacing:--spacing(4)]">
											<CardHeader className="py-3.5">
												<CardTitle className="text-sm font-semibold">
													{group.title}
												</CardTitle>
												<CardDescription className="text-xs">
													{group.description}
												</CardDescription>
											</CardHeader>
											<Separator />
											<CardContent className="px-0 py-1.5">
												<ul>
													{group.items.map((item) => (
														<li key={item.id}>
															<button
																type="button"
																onClick={() => navigateStudent(item.id)}
																className="flex w-full items-center justify-between gap-2 px-4 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none">
																<span>{item.title}</span>
																<IconChevronRight
																	className="size-4 shrink-0 text-muted-foreground"
																	aria-hidden
																/>
															</button>
														</li>
													))}
												</ul>
											</CardContent>
										</Card>
									))}
								</div>
							</section>
						</>
					) : (
						renderStudentSubpage(
							activeItem,
							navigateStudent,
							detail?.id ?? null,
							selectDetail,
						)
					)}
						</div>
						<footer className="mt-auto border-t bg-muted/20 print:hidden">
							<div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 text-xs text-muted-foreground sm:px-6">
								<p>
									© 2026 Maulana Abul Kalam Azad University of Technology . All rights reserved.
								</p>
							</div>
						</footer>
					</div>
				</ScrollArea>
			</SidebarInset>
		</SidebarProvider>
	);
}
