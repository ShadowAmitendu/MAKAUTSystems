import { useId, useState } from "react";
import type { TablerIcon } from "@tabler/icons-react";
import {
	IconCreditCard,
	IconDeviceDesktop,
	IconFileText,
	IconUserPlus,
} from "@tabler/icons-react";
import { PortalHeader } from "@/components/PortalHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PortalRole = "student" | "teacher" | "college" | "admin";

interface HelpDeskChannel {
	title: string;
	phone: string;
	description: string;
	icon: TablerIcon;
}

const ROLE_CONFIG: Record<PortalRole, { label: string; placeholder: string }> = {
	student: { label: "Student", placeholder: "Username" },
	teacher: { label: "Teacher", placeholder: "Faculty ID" },
	college: { label: "College", placeholder: "College code" },
	admin: { label: "Admin", placeholder: "Admin username" },
};

const HELP_DESK: HelpDeskChannel[] = [
	{
		title: "Payments",
		phone: "8282071882",
		description: "Online payment and fee issues. Support is available 24/7.",
		icon: IconCreditCard,
	},
	{
		title: "Technical issues",
		phone: "9836319994",
		description: "Website, login, and exam-related technical help.",
		icon: IconDeviceDesktop,
	},
	{
		title: "Certificates",
		phone: "9163095323",
		description: "Grade cards, transcripts, and duplicate certificates.",
		icon: IconFileText,
	},
	{
		title: "Registration",
		phone: "8420033960",
		description: "Registration and migration queries.",
		icon: IconUserPlus,
	},
];

export function SignInPage({
	portalUrl,
	theme,
	onToggleTheme,
	onBackHome,
	onStudentLogin,
}: {
	portalUrl: string;
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onBackHome: () => void;
	onStudentLogin: () => void;
}) {
	const userId = useId();
	const passwordId = useId();
	const rememberId = useId();

	const [role, setRole] = useState<PortalRole>("student");
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);
	const [error, setError] = useState("");

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (role === "student") {
			onStudentLogin();
			return;
		}
		if (!username.trim() || !password) {
			setError("Enter your username and password.");
			return;
		}
		window.open(portalUrl, "_blank", "noopener,noreferrer");
	};

	return (
		<div className="flex min-h-dvh flex-col bg-background text-foreground">
			<PortalHeader
				theme={theme}
				onToggleTheme={onToggleTheme}
				onNavigateHome={onBackHome}
				title="Maulana Abul Kalam Azad University of Technology"
				subtitle="Smart Examination System"
			/>

			<main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-10 px-4 py-8 sm:px-6">
				<div className="mx-auto w-full max-w-md">
					<Card size="sm" className="[--card-spacing:--spacing(6)]">
						<CardContent className="space-y-5">
							<Tabs
								value={role}
								onValueChange={(value: unknown) => {
									if (
										value === "student" ||
										value === "teacher" ||
										value === "college" ||
										value === "admin"
									) {
										setRole(value);
										setError("");
									}
								}}>
								<TabsList
									aria-label="Account role"
									className="grid w-full grid-cols-4">
									{(Object.keys(ROLE_CONFIG) as PortalRole[]).map((key) => (
										<TabsTrigger key={key} value={key} className="px-2">
											{ROLE_CONFIG[key].label}
										</TabsTrigger>
									))}
								</TabsList>
							</Tabs>

							<form onSubmit={handleSubmit} className="space-y-4" noValidate>
								<label htmlFor={userId} className="sr-only">
									{ROLE_CONFIG[role].placeholder}
								</label>
								<Input
									id={userId}
									type="text"
									autoComplete="username"
									placeholder={ROLE_CONFIG[role].placeholder}
									value={username}
									onChange={(e) => {
										setUsername(e.target.value);
										if (error) setError("");
									}}
								/>

								<div className="relative">
									<label htmlFor={passwordId} className="sr-only">
										Password
									</label>
									<Input
										id={passwordId}
										type={showPassword ? "text" : "password"}
										autoComplete="current-password"
										placeholder="Password"
										className="pe-14"
										value={password}
										onChange={(e) => {
											setPassword(e.target.value);
											if (error) setError("");
										}}
									/>
									<button
										type="button"
										onClick={() => setShowPassword((prev) => !prev)}
										aria-pressed={showPassword}
										className="absolute end-2.5 top-1/2 -translate-y-1/2 px-1 py-1 text-xs font-semibold tracking-wider text-primary uppercase transition-colors hover:text-primary/80 focus-visible:outline-none">
										{showPassword ? "Hide" : "Show"}
									</button>
								</div>

								<div className="flex items-center justify-between gap-2 pt-1 text-xs">
									<label
										htmlFor={rememberId}
										className="inline-flex cursor-pointer items-center gap-2 text-muted-foreground select-none hover:text-foreground">
										<input
											id={rememberId}
											type="checkbox"
											checked={rememberMe}
											onChange={(e) => setRememberMe(e.target.checked)}
											className="size-4 cursor-pointer rounded-sm border border-input bg-transparent accent-primary"
										/>
										<span>Remember me</span>
									</label>

									<a
										href={portalUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="font-medium text-primary underline-offset-4 hover:underline">
										Forgot password?
									</a>
								</div>

								{error && (
									<p role="alert" className="text-xs text-destructive">
										{error}
									</p>
								)}

								<Button type="submit" className="w-full">
									Login
								</Button>
							</form>
						</CardContent>
					</Card>
				</div>

				<section aria-label="Help desk" className="space-y-4">
					<h2 className="text-center text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						Help desk
					</h2>
					<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
						{HELP_DESK.map((item) => {
							const Icon = item.icon;
							return (
								<Card
									key={item.title}
									size="sm"
									className="h-full gap-2.5 transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
									<CardContent className="space-y-2">
										<div className="flex items-center gap-2 text-xs font-medium text-primary">
											<Icon className="size-4 shrink-0" aria-hidden />
											<span>{item.title}</span>
										</div>
										<a
											href={`tel:${item.phone}`}
											className="block text-base font-semibold tracking-tight text-foreground tabular-nums underline decoration-primary/50 underline-offset-4 hover:text-primary">
											{item.phone}
										</a>
										<p className="text-xs leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</section>
			</main>

			<footer className="border-t bg-muted/20">
				<div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
					<div>
						<p className="font-semibold text-foreground/90">
							MAKAUT Examination System
						</p>
						<p>
							© 2026 Maulana Abul Kalam Azad University of Technology . All rights reserved.
						</p>
					</div>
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
		</div>
	);
}
