import { useId, useState } from "react";
import {
	IconArrowLeft,
	IconEye,
	IconEyeOff,
	IconLogin,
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
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LoginMode = "partner" | "admin";

const LOGIN_MODE_CONFIG: Record<
	LoginMode,
	{
		breadcrumb: string;
		title: string;
		description: string;
		passwordMaxLength: number;
		targetUrl: string;
	}
> = {
	partner: {
		breadcrumb: "Institute / Partner Login",
		title: "Login for Administrator / Collaborative Partners",
		description: "Enrollment in Certificate, Diploma, and PGD Courses.",
		passwordMaxLength: 30,
		targetUrl: "https://makautwb.in.net/cdp/inputs/comlogin.aspx",
	},
	admin: {
		breadcrumb: "Administrator Login",
		title: "Login for Administrator",
		description: "Enrolment in Certificate, Diploma, and PGD Courses.",
		passwordMaxLength: 20,
		targetUrl: "https://makautwb.in.net/cdp/inputs/admlogin.aspx",
	},
};

interface CdpPartnerLoginPageProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onBackCdp: () => void;
	mode?: LoginMode;
}

export function CdpPartnerLoginPage({
	theme,
	onToggleTheme,
	onBackHome,
	onBackCdp,
	mode = "partner",
}: CdpPartnerLoginPageProps) {
	const config = LOGIN_MODE_CONFIG[mode];
	const loginId = useId();
	const passwordId = useId();

	const [login, setLogin] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!login.trim() || !password) {
			setError("Enter both your Login ID and Password.");
			return;
		}
		setError("");
		window.open(config.targetUrl, "_blank", "noopener,noreferrer");
	};

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<a
				href="#cdp-partner-login-main"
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
				id="cdp-partner-login-main"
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
							<BreadcrumbPage>{config.breadcrumb}</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<div className="mx-auto max-w-md pt-2">
					<Card>
						<CardHeader>
							<CardTitle className="text-lg">{config.title}</CardTitle>
							<CardDescription>{config.description}</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit} className="space-y-4" noValidate>
								<div className="space-y-1.5">
									<Label htmlFor={loginId}>Login</Label>
									<Input
										id={loginId}
										type="text"
										maxLength={11}
										placeholder="Enter login ID"
										value={login}
										onChange={(e) => {
											setLogin(e.target.value);
											if (error) setError("");
										}}
										required
									/>
								</div>

								<div className="space-y-1.5">
									<Label htmlFor={passwordId}>Password</Label>
									<div className="relative">
										<Input
											id={passwordId}
											type={showPassword ? "text" : "password"}
											maxLength={config.passwordMaxLength}
											placeholder="Enter password"
											className="pe-9"
											value={password}
											onChange={(e) => {
												setPassword(e.target.value);
												if (error) setError("");
											}}
											required
										/>
										<button
											type="button"
											onClick={() => setShowPassword((prev) => !prev)}
											aria-label={
												showPassword ? "Hide password" : "Show password"
											}
											className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
											{showPassword ? (
												<IconEyeOff className="size-4" aria-hidden />
											) : (
												<IconEye className="size-4" aria-hidden />
											)}
										</button>
									</div>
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
