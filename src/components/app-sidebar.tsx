import * as React from "react";
import {
	IconAccessible,
	IconAlertTriangle,
	IconCheck,
	IconLifebuoy,
	IconLogout,
	IconMinus,
	IconPalette,
	IconPlus,
	IconSchool,
	IconSelector,
	IconSend,
	IconUserCircle,
} from "@tabler/icons-react";
import {
	A11Y_TOGGLES,
	DEFAULT_A11Y_PREFS,
	FONT_SCALE_OPTIONS,
	applyAccessibilityPrefs,
	getStoredA11yPrefs,
	type A11yPrefs,
	type A11yToggleKey,
	type FontScaleId,
} from "@/lib/accessibility";
import {
	BACKGROUND_TINTS,
	THEME_COLORS,
	applyThemeAppearance,
	getStoredBackgroundTint,
	getStoredThemeColor,
	type BackgroundTintId,
	type ThemeColorId,
} from "@/lib/theme-colors";
import { useStudentAvatar } from "@/lib/student-avatar";
import { usePersistedState } from "@/lib/persisted-state";
import { Button } from "@/components/ui/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarRail,
	SidebarSeparator,
	useSidebar,
} from "@/components/ui/sidebar";
import {
	STUDENT_FORM_GROUPS,
	STUDENT_NAV_GROUPS,
	type StudentNavId,
} from "@/roles/student/student-nav";

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
	activeItem?: StudentNavId;
	onSelectItem?: (id: StudentNavId) => void;
	onSignOut?: () => void;
}

export function AppSidebar({
	activeItem = "dashboard",
	onSelectItem,
	onSignOut,
	...props
}: AppSidebarProps) {
	const [confirmSignOut, setConfirmSignOut] = React.useState(false);
	const [themeDialogOpen, setThemeDialogOpen] = React.useState(false);
	const [a11yDialogOpen, setA11yDialogOpen] = React.useState(false);
	const [themeColor, setThemeColor] = React.useState<ThemeColorId>(
		getStoredThemeColor,
	);
	const [bgTint, setBgTint] = React.useState<BackgroundTintId>(
		getStoredBackgroundTint,
	);
	const [a11yPrefs, setA11yPrefs] =
		React.useState<A11yPrefs>(getStoredA11yPrefs);
	const avatarSrc = useStudentAvatar();

	const updateThemeAppearance = (
		nextColor: ThemeColorId,
		nextTint: BackgroundTintId,
	) => {
		setThemeColor(nextColor);
		setBgTint(nextTint);
		applyThemeAppearance(nextColor, nextTint);
	};

	const updateA11yPrefs = (updater: (prev: A11yPrefs) => A11yPrefs) => {
		setA11yPrefs((prev) => {
			const next = updater(prev);
			applyAccessibilityPrefs(next);
			return next;
		});
	};

	const setFontScale = (fontScale: FontScaleId) =>
		updateA11yPrefs((prev) => ({ ...prev, fontScale }));

	const toggleA11yOption = (key: A11yToggleKey) =>
		updateA11yPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
	const [openGroupId, setOpenGroupId] = usePersistedState<string | null>(
		"sidebar:open-group",
		(() => {
			const activeGroup = STUDENT_FORM_GROUPS.find(
				(group) =>
					group.items.length > 1 &&
					group.items.some((item) => item.id === activeItem),
			);
			return activeGroup?.id ?? null;
		})(),
	);
	const [prevActiveItem, setPrevActiveItem] = React.useState(activeItem);
	const { state, isMobile } = useSidebar();
	const isIconCollapsed = state === "collapsed" && !isMobile;

	if (prevActiveItem !== activeItem) {
		setPrevActiveItem(activeItem);
		const activeGroup = STUDENT_FORM_GROUPS.find(
			(group) =>
				group.items.length > 1 &&
				group.items.some((item) => item.id === activeItem),
		);
		if (activeGroup) {
			setOpenGroupId(activeGroup.id);
		}
	}

	const [overviewGroup, ...secondaryNavGroups] = STUDENT_NAV_GROUPS;

	return (
		<Sidebar collapsible="icon" aria-label="Student navigation" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							size="lg"
							tooltip="MAKAUT — Student Workspace"
							onClick={() => onSelectItem?.("dashboard")}>
							<div className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
								<IconSchool className="size-4" aria-hidden />
							</div>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-semibold">MAKAUT</span>
								<span className="truncate text-xs text-muted-foreground">
									Student Workspace
								</span>
							</div>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>

			<SidebarContent className="overflow-hidden">
				<ScrollArea className="min-h-0 flex-1">
					<SidebarGroup>
						<SidebarGroupLabel>{overviewGroup.label}</SidebarGroupLabel>
						<SidebarMenu>
							{overviewGroup.items.map((item) => {
								const Icon = item.icon;
								return (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											tooltip={item.title}
											isActive={activeItem === item.id}
											aria-current={activeItem === item.id ? "page" : undefined}
											onClick={() => onSelectItem?.(item.id)}>
											<Icon className="size-4 shrink-0" aria-hidden />
											<span>{item.title}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroup>

					<SidebarSeparator />

					<SidebarGroup>
						<SidebarGroupLabel>Forms</SidebarGroupLabel>
						<SidebarMenu>
							{STUDENT_FORM_GROUPS.map((group) => {
								const GroupIcon = group.icon;
								if (group.items.length === 1) {
									const singleItem = group.items[0];
									return (
										<SidebarMenuItem key={group.id}>
											<SidebarMenuButton
												tooltip={group.title}
												isActive={activeItem === singleItem.id}
												aria-current={
													activeItem === singleItem.id ? "page" : undefined
												}
												onClick={() => onSelectItem?.(singleItem.id)}>
												<GroupIcon className="size-4 shrink-0" aria-hidden />
												<span>{group.title}</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
									);
								}

								const hasActiveChild = group.items.some(
									(item) => item.id === activeItem,
								);

								if (isIconCollapsed) {
									return (
										<SidebarMenuItem key={group.id}>
											<DropdownMenu>
												<DropdownMenuTrigger
													render={
														<SidebarMenuButton
															tooltip={group.title}
															isActive={hasActiveChild}
															className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
														/>
													}>
													<GroupIcon className="size-4 shrink-0" aria-hidden />
													<span>{group.title}</span>
												</DropdownMenuTrigger>
												<DropdownMenuContent
													side="right"
													align="start"
													sideOffset={8}
													className="min-w-52">
													<DropdownMenuGroup>
														<DropdownMenuLabel>{group.title}</DropdownMenuLabel>
														<DropdownMenuSeparator />
														{group.items.map((item) => {
															const ItemIcon = item.icon;
															return (
																<DropdownMenuItem
																	key={item.id}
																	className={
																		activeItem === item.id
																			? "bg-accent text-accent-foreground font-medium"
																			: undefined
																	}
																	onClick={() => onSelectItem?.(item.id)}>
																	<ItemIcon
																		className="size-4 shrink-0"
																		aria-hidden
																	/>
																	<span>{item.title}</span>
																</DropdownMenuItem>
															);
														})}
													</DropdownMenuGroup>
												</DropdownMenuContent>
											</DropdownMenu>
										</SidebarMenuItem>
									);
								}

								return (
									<Collapsible
										key={group.id}
										open={openGroupId === group.id}
										onOpenChange={(open) =>
											setOpenGroupId(open ? group.id : null)
										}
										className="group/collapsible">
										<SidebarMenuItem>
											<SidebarMenuButton
												tooltip={group.title}
												render={<CollapsibleTrigger />}
												className="font-medium">
												<GroupIcon className="size-4 shrink-0" aria-hidden />
												<span>{group.title}</span>
												<IconPlus
													className="ml-auto group-data-[collapsible=icon]:hidden group-aria-expanded/menu-button:hidden"
													aria-hidden
												/>
												<IconMinus
													className="ml-auto hidden group-data-[collapsible=icon]:hidden group-aria-expanded/menu-button:block"
													aria-hidden
												/>
											</SidebarMenuButton>
											<CollapsibleContent>
												<SidebarMenuSub>
													{group.items.map((item) => {
														const ItemIcon = item.icon;
														return (
															<SidebarMenuSubItem key={item.id}>
																<SidebarMenuSubButton
																	isActive={activeItem === item.id}
																	aria-current={
																		activeItem === item.id ? "page" : undefined
																	}
																	render={
																		<button
																			type="button"
																			className="w-full text-left"
																			onClick={() => onSelectItem?.(item.id)}
																		/>
																	}>
																	<ItemIcon
																		className="size-3.5 shrink-0"
																		aria-hidden
																	/>
																	<span>{item.title}</span>
																</SidebarMenuSubButton>
															</SidebarMenuSubItem>
														);
													})}
												</SidebarMenuSub>
											</CollapsibleContent>
										</SidebarMenuItem>
									</Collapsible>
								);
							})}
						</SidebarMenu>
					</SidebarGroup>

					{secondaryNavGroups.map((group) => (
						<React.Fragment key={group.label}>
							<SidebarSeparator />
							<SidebarGroup>
								<SidebarGroupLabel>{group.label}</SidebarGroupLabel>
								<SidebarMenu>
									{group.items.map((item) => {
										const Icon = item.icon;
										return (
											<SidebarMenuItem key={item.id}>
												<SidebarMenuButton
													tooltip={item.title}
													isActive={activeItem === item.id}
													aria-current={
														activeItem === item.id ? "page" : undefined
													}
													onClick={() => onSelectItem?.(item.id)}>
													<Icon className="size-4 shrink-0" aria-hidden />
													<span>{item.title}</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										);
									})}
								</SidebarMenu>
							</SidebarGroup>
						</React.Fragment>
					))}
				</ScrollArea>

				<SidebarSeparator />
				<SidebarGroup className="py-1.5">
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuButton
								size="sm"
								tooltip="Support"
								isActive={activeItem === "support"}
								onClick={() => onSelectItem?.("support")}>
								<IconLifebuoy className="size-4 shrink-0" aria-hidden />
								<span>Support</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<SidebarMenuButton
								size="sm"
								tooltip="Feedback"
								isActive={activeItem === "feedback"}
								onClick={() => onSelectItem?.("feedback")}>
								<IconSend className="size-4 shrink-0" aria-hidden />
								<span>Feedback</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem>
						<DropdownMenu>
							<DropdownMenuTrigger
								render={
								<SidebarMenuButton
									size="lg"
									tooltip="Aarav Sen"
									className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
								/>
							}>
							<div className="size-8 shrink-0 overflow-hidden rounded-md bg-sidebar-accent">
								<img
									src={avatarSrc}
									alt="Aarav Sen"
									className="size-full object-cover"
								/>
							</div>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-medium">
									Aarav Sen
								</span>
								<span className="truncate text-xs text-muted-foreground tabular-nums">
									Roll 15242723042
								</span>
							</div>
							<IconSelector className="ml-auto size-4" aria-hidden />
						</DropdownMenuTrigger>
						<DropdownMenuContent
							side="top"
							align="end"
							sideOffset={6}
							className="min-w-56">
							<DropdownMenuGroup>
								<DropdownMenuLabel className="p-0 font-normal">
									<div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
										<div className="size-8 shrink-0 overflow-hidden rounded-md bg-sidebar-accent">
											<img
												src={avatarSrc}
												alt="Aarav Sen"
												className="size-full object-cover"
											/>
										</div>
										<div className="grid flex-1 text-left text-sm leading-tight">
											<span className="truncate font-medium">
												Aarav Sen
											</span>
											<span className="truncate text-xs text-muted-foreground tabular-nums">
												Roll 15242723042
											</span>
										</div>
									</div>
								</DropdownMenuLabel>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuItem
									onClick={() => onSelectItem?.("profile-and-password")}>
									<IconUserCircle className="size-4" aria-hidden />
									<span>Profile</span>
								</DropdownMenuItem>
								<DropdownMenuItem onClick={() => setThemeDialogOpen(true)}>
									<IconPalette className="size-4" aria-hidden />
									<span>Theme & Colors</span>
								</DropdownMenuItem>
								<DropdownMenuItem onClick={() => setA11yDialogOpen(true)}>
									<IconAccessible className="size-4" aria-hidden />
									<span>Accessibility</span>
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									variant="destructive"
									onClick={() => setConfirmSignOut(true)}>
									<IconLogout className="size-4" aria-hidden />
									<span>Sign out</span>
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>

			<SidebarRail />

			<Dialog open={themeDialogOpen} onOpenChange={setThemeDialogOpen}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<IconPalette className="size-4 text-primary" aria-hidden />
							<span>Theme & Colors</span>
						</DialogTitle>
						<DialogDescription>
							Customize the accent color and background surface tint.
						</DialogDescription>
					</DialogHeader>

					<div className="space-y-5 py-1">
						<div className="space-y-2.5">
							<p className="text-xs font-medium text-muted-foreground">
								Theme color
							</p>
							<div className="grid grid-cols-5 gap-2">
								{THEME_COLORS.map((color) => {
									const selected = themeColor === color.id;
									return (
										<button
											key={color.id}
											type="button"
											onClick={() => updateThemeAppearance(color.id, bgTint)}
											className={`flex flex-col items-center gap-1.5 rounded-lg border p-2 text-xs transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
												selected
													? "border-primary bg-accent/60 font-medium text-foreground"
													: "border-border text-muted-foreground"
											}`}>
											<span
												className="flex size-6 items-center justify-center rounded-full border border-black/10 text-white shadow-xs"
												style={{ backgroundColor: color.swatch }}>
												{selected && (
													<IconCheck className="size-3.5" aria-hidden />
												)}
											</span>
											<span className="truncate">{color.label}</span>
										</button>
									);
								})}
							</div>
						</div>

						<div className="space-y-2.5">
							<p className="text-xs font-medium text-muted-foreground">
								Background tint
							</p>
							<div className="grid grid-cols-2 gap-2">
								{BACKGROUND_TINTS.map((tint) => {
									const selected = bgTint === tint.id;
									return (
										<button
											key={tint.id}
											type="button"
											onClick={() => updateThemeAppearance(themeColor, tint.id)}
											className={`flex flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
												selected
													? "border-primary bg-accent/60"
													: "border-border"
											}`}>
											<span className="flex w-full items-center justify-between text-xs font-medium text-foreground">
												<span>{tint.label}</span>
												{selected && (
													<IconCheck
														className="size-3.5 text-primary"
														aria-hidden
													/>
												)}
											</span>
											<span className="text-[11px] leading-snug text-muted-foreground">
												{tint.description}
											</span>
										</button>
									);
								})}
							</div>
						</div>
					</div>

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => updateThemeAppearance("neutral", "clean")}>
							Reset default
						</Button>
						<Button
							type="button"
							size="sm"
							onClick={() => setThemeDialogOpen(false)}>
							Done
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<Dialog open={a11yDialogOpen} onOpenChange={setA11yDialogOpen}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<IconAccessible className="size-4 text-primary" aria-hidden />
							<span>Accessibility</span>
						</DialogTitle>
						<DialogDescription>
							Adjust text size, contrast, spacing, and motion for comfortable
							reading and navigation.
						</DialogDescription>
					</DialogHeader>

					<div className="space-y-5 py-1">
						<div className="space-y-2.5">
							<p className="text-xs font-medium text-muted-foreground">
								Text size
							</p>
							<div className="grid grid-cols-3 gap-2">
								{FONT_SCALE_OPTIONS.map((opt) => {
									const selected = a11yPrefs.fontScale === opt.id;
									return (
										<button
											key={opt.id}
											type="button"
											aria-pressed={selected}
											onClick={() => setFontScale(opt.id)}
											className={`flex flex-col items-center gap-0.5 rounded-lg border px-3 py-2 text-xs transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
												selected
													? "border-primary bg-accent/60 font-medium text-foreground"
													: "border-border text-muted-foreground"
											}`}>
											<span>{opt.label}</span>
											<span className="text-[11px] tabular-nums opacity-80">
												{opt.sample}
											</span>
										</button>
									);
								})}
							</div>
						</div>

						<div className="space-y-2">
							{A11Y_TOGGLES.map((item) => {
								const enabled = a11yPrefs[item.key];
								const labelId = `a11y-label-${item.key}`;
								return (
									<div
										key={item.key}
										className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2.5">
										<div className="space-y-0.5">
											<p
												id={labelId}
												className="text-xs font-medium text-foreground">
												{item.label}
											</p>
											<p className="text-[11px] leading-snug text-muted-foreground">
												{item.description}
											</p>
										</div>
										<button
											type="button"
											role="switch"
											aria-checked={enabled}
											aria-labelledby={labelId}
											onClick={() => toggleA11yOption(item.key)}
											className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
												enabled
													? "border-primary bg-primary"
													: "border-border bg-muted"
											}`}>
											<span
												className={`pointer-events-none block size-3.5 rounded-full bg-background shadow-xs transition-transform ${
													enabled ? "translate-x-4.5" : "translate-x-0.5"
												}`}
											/>
										</button>
									</div>
								);
							})}
						</div>
					</div>

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => updateA11yPrefs(() => DEFAULT_A11Y_PREFS)}>
							Reset defaults
						</Button>
						<Button
							type="button"
							size="sm"
							onClick={() => setA11yDialogOpen(false)}>
							Done
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<Dialog open={confirmSignOut} onOpenChange={setConfirmSignOut}>
				<DialogContent className="sm:max-w-sm">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<IconAlertTriangle
								className="size-4 text-amber-600 dark:text-amber-400"
								aria-hidden
							/>
							<span>Sign out of your account?</span>
						</DialogTitle>
						<DialogDescription>
							You will be returned to the sign-in page and any unsaved form
							changes will be lost.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							variant="outline"
							size="sm"
							onClick={() => setConfirmSignOut(false)}>
							Cancel
						</Button>
						<Button
							variant="destructive"
							size="sm"
							onClick={() => {
								setConfirmSignOut(false);
								onSignOut?.();
							}}>
							Sign out
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</Sidebar>
	);
}
