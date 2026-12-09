import {
	IconAlertTriangle,
	IconArrowLeft,
	IconExternalLink,
	IconHelp,
	IconKey,
	IconLogin,
	IconMail,
	IconSettings,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const SYSTEM_REQUIREMENTS = [
	"Personal Computer / Laptop with Web camera may be used with minimum 2GB RAM.",
	"Good Internet Connection preferably with speed at or above 10 Mbps.",
	"Suitable Chrome Version 76+, Mozilla Firefox 70+. Other versions may be compatible but not tested.",
] as const;

const IMPORTANT_INSTRUCTIONS = [
	"If save password from Chrome browser comes, remove immediately before proceeding to exam.",
	"All your actions are recorded during exam.",
	"Sign In For Exam will open at exam time.",
	"Please use your Roll and Application No for Exam.",
	"Please mention roll no for any query through email.",
] as const;

interface CdpExamPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackCdp: () => void;
}

export function CdpExamPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackCdp,
}: CdpExamPageProps) {
	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#cdp-exam-main"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Online Examination"
			/>

			<main
				id="cdp-exam-main"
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
							<BreadcrumbPage>Online Examination</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-1">
						<h1 className="font-heading text-2xl font-semibold tracking-tight">
							Online Examination
						</h1>
						<p className="text-sm text-muted-foreground">
							System requirements, exam instructions, and candidate sign-in for
							CDP online examinations.
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<Button
							variant="outline"
							size="sm"
							render={
								<a href="mailto:makautwbhelp@gmail.com">
									<IconMail className="size-4" aria-hidden />
									<span>makautwbhelp@gmail.com</span>
								</a>
							}
						/>
						<Button
							variant="outline"
							size="sm"
							onClick={onBackCdp}>
							<IconArrowLeft className="size-4" aria-hidden />
							<span>Back to CDP</span>
						</Button>
					</div>
				</section>

				<div className="grid gap-5 lg:grid-cols-3">
					<Card size="sm" className="gap-0 py-0 lg:col-span-2 [--card-spacing:--spacing(5)]">
						<CardHeader className="flex-row items-center gap-2.5 py-3.5">
							<IconSettings className="size-4 text-muted-foreground" aria-hidden />
							<CardTitle className="text-sm font-semibold">
								System Requirement Guidelines
							</CardTitle>
						</CardHeader>
						<Separator />
						<CardContent className="space-y-4 py-4">
							<ol className="list-decimal space-y-2 ps-5 text-sm text-foreground">
								{SYSTEM_REQUIREMENTS.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ol>
							<div className="pt-1">
								<Button
									variant="outline"
									size="sm"
									render={
										<a
											href="https://mwbexams.in.net/oep/inputs/faq.aspx"
											target="_blank"
											rel="noopener noreferrer">
											<IconHelp className="size-4" aria-hidden />
											<span>
												Frequently Asked Questions (Online Mock Test &amp;
												Examination)
											</span>
											<IconExternalLink className="size-3.5" aria-hidden />
										</a>
									}
								/>
							</div>
						</CardContent>
					</Card>

					<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
						<CardHeader className="flex-row items-center gap-2.5 py-3.5">
							<IconLogin className="size-4 text-muted-foreground" aria-hidden />
							<CardTitle className="text-sm font-semibold">
								Online Exam Access
							</CardTitle>
						</CardHeader>
						<Separator />
						<CardContent className="flex flex-col gap-3 py-4">
							<Button
								className="w-full"
								render={
									<a
										href="https://mwbexams.in.net/oep"
										target="_blank"
										rel="noopener noreferrer">
										<IconLogin className="size-4" aria-hidden />
										<span>Sign In For Exam</span>
										<IconExternalLink className="size-3.5" aria-hidden />
									</a>
								}
							/>
							<Button
								type="button"
								variant="outline"
								disabled
								className="w-full">
								<IconKey className="size-4" aria-hidden />
								<span>Get Password</span>
							</Button>
							<p className="text-xs text-muted-foreground">
								Get Password and Sign In For Exam open at the scheduled exam
								time.
							</p>
						</CardContent>
					</Card>
				</div>

				<Card size="sm" className="gap-0 border-amber-500/30 bg-amber-500/[0.04] py-0 dark:border-amber-400/30 dark:bg-amber-400/[0.05] [--card-spacing:--spacing(5)]">
					<CardHeader className="flex-row items-center gap-2.5 py-3.5">
						<IconAlertTriangle
							className="size-4 text-amber-600 dark:text-amber-400"
							aria-hidden
						/>
						<CardTitle className="text-sm font-semibold">
							Important Instructions
						</CardTitle>
					</CardHeader>
					<Separator />
					<CardContent className="py-4">
						<ul className="list-disc space-y-2 ps-5 text-sm text-foreground">
							{IMPORTANT_INSTRUCTIONS.map((note) => (
								<li key={note}>{note}</li>
							))}
						</ul>
					</CardContent>
				</Card>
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
