import { IconMoon, IconSun, IconWorld } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface PortalHeaderProps {
	theme: "light" | "dark";
	onToggleTheme: () => void;
	onNavigateHome?: () => void;
	showUniversityLink?: boolean;
	title?: string;
	subtitle?: string;
}

export function PortalHeader({
	theme,
	onToggleTheme,
	onNavigateHome,
	showUniversityLink = false,
	title = "Maulana Abul Kalam Azad University of Technology, West Bengal",
	subtitle = "formerly known as West Bengal University of Technology",
}: PortalHeaderProps) {
	return (
		<header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
			<div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
				<a
					href="/"
					onClick={(event) => {
						if (onNavigateHome) {
							event.preventDefault();
							onNavigateHome();
						}
					}}
					className="inline-flex min-w-0 items-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
					<span className="leading-snug">
						<span className="block font-heading text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
							{title}
						</span>
						<span className="block text-xs text-muted-foreground sm:text-[13px]">
							{subtitle}
						</span>
					</span>
				</a>
				<div className="flex shrink-0 items-center gap-2">
					{showUniversityLink && (
						<Tooltip>
							<TooltipTrigger
								render={
									<Button
										variant="outline"
										size="sm"
										className="max-sm:size-9 max-sm:px-0"
										render={
											<a
												href="https://www.makautwb.ac.in/"
												target="_blank"
												rel="noopener noreferrer"
												aria-label="University website"
											/>
										}>
										<IconWorld className="size-4" aria-hidden />
										<span className="max-sm:hidden">University website</span>
									</Button>
								}
							/>
							<TooltipContent>Open university website</TooltipContent>
						</Tooltip>
					)}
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
			</div>
		</header>
	);
}
