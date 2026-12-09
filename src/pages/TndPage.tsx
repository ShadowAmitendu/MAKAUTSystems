import {
	IconAward,
	IconBuilding,
	IconCertificate,
	IconCheck,
	IconCopy,
	IconExternalLink,
	IconFileCertificate,
	IconFileText,
	IconLanguage,
	IconRosetteDiscountCheck,
	IconScript,
	IconShieldLock,
	IconUser,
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
import { Separator } from "@/components/ui/separator";

const NEW_APPLICATIONS = [
	{
		title: "Transcript (Consolidated Statement of Grades)",
		description:
			"Apply online for an official consolidated statement of semester grades.",
		url: "https://makautwb.in.net/tnd/inputs/wbutinstruction?ch=t",
		icon: IconScript,
	},
	{
		title: "Duplicate Grade Card(s) / Degree Certificate",
		description:
			"Request replacement copies of lost or damaged grade cards or degree certificates.",
		url: "https://makautwb.in.net/tnd/inputs/wbutinstruction?ch=d",
		icon: IconCopy,
	},
	{
		title: "Certified Copy",
		description:
			"Apply for an attested certified copy of university academic documents.",
		url: "https://makautwb.in.net/tnd/inputs/wbutinstruction?ch=a",
		icon: IconFileCertificate,
	},
	{
		title: "Verification of Academic Credentials",
		description:
			"Submit an official academic record or degree verification request.",
		url: "https://makautwb.in.net/tnd/inputs/veriwbutinstruction?ch=v",
		icon: IconRosetteDiscountCheck,
	},
	{
		title: "Medium of Instruction Letter",
		description:
			"Request an official certificate confirming English as the medium of instruction.",
		url: "https://makautwb.in.net/tnd/inputs/wbutinstruction?ch=m",
		icon: IconLanguage,
	},
] as const;

const EXISTING_AND_LOGINS = [
	{
		title: "Verify Application Status",
		description: "Track submitted transcript, duplicate, or verification requests.",
		url: "https://makautwb.in.net/tnd/inputs/checkstatus",
		icon: IconCheck,
	},
	{
		title: "Student's Login",
		description: "Sign in to manage or continue an existing student application.",
		url: "https://makautwb.in.net/tnd/inputs/login?ch=1",
		icon: IconUser,
	},
	{
		title: "Organisation Login for Verification",
		description:
			"Sign-in for employers, universities, and background verification agencies.",
		url: "https://makautwb.in.net/tnd/inputs/veriwbutinstruction?ch=v",
		icon: IconBuilding,
	},
	{
		title: "Staff Login",
		description: "Controller of Examinations (CoE) staff processing sign-in.",
		url: "https://makautwb.in.net/tnd/inputs/login?ch=2",
		icon: IconShieldLock,
	},
] as const;

interface TndPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
}

export function TndPage({ theme, onToggleTheme, onBackHome }: TndPageProps) {
	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#tnd-main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none">
				Skip to main content
			</a>

			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				showUniversityLink
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Transcript, Duplicate Grade Card & Verification"
			/>

			<main
				id="tnd-main-content"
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
							<BreadcrumbPage>
								Transcript, Duplicate Grade Card &amp; Verification
							</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-1">
						<h1 className="font-heading text-2xl font-semibold tracking-tight">
							Transcript, Duplicate Grade Card &amp; Verification
						</h1>
						<p className="text-sm text-muted-foreground">
							Online applications for transcripts, duplicate documents,
							credential verification, and status tracking.
						</p>
					</div>
					<Button
						size="sm"
						className="w-fit"
						render={
							<a
								href="https://makautwb.in.net/tnd/inputs/checkstatus"
								target="_blank"
								rel="noopener noreferrer">
								<IconCertificate className="size-4" aria-hidden />
								<span>Verify Status</span>
								<IconExternalLink className="size-3.5" aria-hidden />
							</a>
						}
					/>
				</section>

				<a
					href="https://makautwb.in.net/tnd/inputs/wbutinstruction?ch=u"
					target="_blank"
					rel="noopener noreferrer"
					className="group flex flex-col gap-2 rounded-lg border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-start gap-3 sm:items-center">
						<div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
							<IconAward className="size-4.5" aria-hidden />
						</div>
						<div className="space-y-0.5">
							<div className="flex flex-wrap items-center gap-2">
								<span className="text-sm font-semibold text-foreground">
									Apply for Degree Certificate 2023–2025
								</span>
								<Badge variant="secondary" className="h-5 px-2 text-[11px]">
									College codes: 165, 171, 210, 246, 299
								</Badge>
							</div>
							<p className="text-xs text-muted-foreground">
								Dedicated online application window for eligible 2023–2025
								graduating students.
							</p>
						</div>
					</div>
					<span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary">
						<span>Apply now</span>
						<IconExternalLink className="size-3.5" aria-hidden />
					</span>
				</a>

				<section aria-labelledby="tnd-new-apps-heading" className="space-y-2.5">
					<h2
						id="tnd-new-apps-heading"
						className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						New Applications
					</h2>
					<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{NEW_APPLICATIONS.map((item) => {
							const Icon = item.icon;
							return (
								<a
									key={item.title}
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex items-start gap-3 rounded-lg border bg-card p-3.5 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
									<div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
										<Icon className="size-4.5" aria-hidden />
									</div>
									<div className="min-w-0 flex-1 space-y-1">
										<div className="flex items-start justify-between gap-2">
											<span className="text-sm font-semibold leading-snug text-foreground">
												{item.title}
											</span>
											<IconExternalLink
												className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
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

				<section aria-labelledby="tnd-logins-heading" className="space-y-2.5">
					<h2
						id="tnd-logins-heading"
						className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Existing Applications &amp; Sign-In
					</h2>
					<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
						{EXISTING_AND_LOGINS.map((item) => {
							const Icon = item.icon;
							return (
								<a
									key={item.title}
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex items-start gap-3 rounded-lg border bg-card p-3.5 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
									<div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
										<Icon className="size-4.5" aria-hidden />
									</div>
									<div className="min-w-0 flex-1 space-y-1">
										<div className="flex items-start justify-between gap-2">
											<span className="text-sm font-semibold leading-snug text-foreground">
												{item.title}
											</span>
											<IconExternalLink
												className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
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

				<section aria-labelledby="tnd-notice-heading">
					<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
						<CardHeader className="py-3.5">
							<CardTitle id="tnd-notice-heading" className="text-sm font-semibold">
								Official Notices
							</CardTitle>
						</CardHeader>
						<Separator />
						<CardContent className="px-0">
							<ul className="divide-y">
								<li className="transition-colors hover:bg-muted/45">
									<a
										href="https://makautwb.in.net/tnd/inputs/notices/Notice-for-fee.pdf"
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center justify-between gap-4 px-5 py-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
										<div className="flex min-w-0 items-center gap-3">
											<IconFileText
												className="size-4 shrink-0 text-muted-foreground"
												aria-hidden
											/>
											<span className="font-medium text-foreground">
												Notice for fees of Provisional Certificate, Transcripts
												(Consolidated Statement of Grades), Duplicate Grade Card
												&amp; Certificate and Verification
											</span>
										</div>
										<div className="flex shrink-0 items-center gap-2">
											<Badge
												variant="secondary"
												className="h-5 px-2 text-[11px] font-normal">
												Fee Notice
											</Badge>
											<IconExternalLink
												className="size-3.5 text-muted-foreground"
												aria-hidden
											/>
										</div>
									</a>
								</li>
							</ul>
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
