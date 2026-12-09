import { useId, useState } from "react";
import {
	IconArrowLeft,
	IconCertificate,
	IconExternalLink,
	IconLogin,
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
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface CdpStudentLoginPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackCdp: () => void;
}

export function CdpStudentLoginPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackCdp,
}: CdpStudentLoginPageProps) {
	const appNoId = useId();
	const dobId = useId();

	const [applicationNo, setApplicationNo] = useState("");
	const [dob, setDob] = useState("");
	const [error, setError] = useState("");

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!applicationNo.trim() || !dob) {
			setError("Enter both your Application No and Date of Birth.");
			return;
		}
		setError("");
		window.open(
			"https://makautwb.in.net/cdp/inputs/stulogin.aspx",
			"_blank",
			"noopener,noreferrer",
		);
	};

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#cdp-student-login-main"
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
				id="cdp-student-login-main"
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
							<BreadcrumbPage>Student Login</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div className="mx-auto max-w-md pt-2">
					<Card>
						<CardHeader>
							<CardTitle className="text-lg">Login for Students</CardTitle>
							<CardDescription>
								Sign in with your CDP Application No and Date of Birth.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit} className="space-y-4" noValidate>
								<div className="space-y-1.5">
									<Label htmlFor={appNoId}>Application No</Label>
									<Input
										id={appNoId}
										type="text"
										maxLength={6}
										placeholder="6-character application number"
										value={applicationNo}
										onChange={(e) => {
											setApplicationNo(e.target.value);
											if (error) setError("");
										}}
										required
									/>
								</div>

								<div className="space-y-1.5">
									<Label htmlFor={dobId}>Date of Birth</Label>
									<Input
										id={dobId}
										type="date"
										value={dob}
										onChange={(e) => {
											setDob(e.target.value);
											if (error) setError("");
										}}
										required
									/>
								</div>

								{error ? (
									<p role="alert" className="text-xs font-medium text-destructive">
										{error}
									</p>
								) : null}

								<div className="flex items-center gap-2 pt-1">
									<Button type="submit" className="flex-1">
										<IconLogin className="size-4" aria-hidden />
										<span>Sign in</span>
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={onBackCdp}>
										<IconArrowLeft className="size-4" aria-hidden />
										<span>Back</span>
									</Button>
								</div>
							</form>
						</CardContent>
						<Separator />
						<CardFooter className="justify-between py-3">
							<span className="flex items-center gap-1.5 text-xs text-muted-foreground">
								<IconCertificate className="size-4" aria-hidden />
								<span>Online Examination</span>
								<Badge variant="default" className="h-4 px-1.5 text-[10px]">
									New
								</Badge>
							</span>
							<Button
								variant="ghost"
								size="xs"
								render={
									<a
										href="https://mwbexams.in.net/oep"
										target="_blank"
										rel="noopener noreferrer">
										<span>Go to Exam</span>
										<IconExternalLink className="size-3.5" aria-hidden />
									</a>
								}
							/>
						</CardFooter>
					</Card>
				</div>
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
