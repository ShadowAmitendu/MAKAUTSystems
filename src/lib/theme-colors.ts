export type ThemeColorId =
	| "neutral"
	| "blue"
	| "indigo"
	| "violet"
	| "rose"
	| "orange"
	| "amber"
	| "emerald"
	| "teal"
	| "cyan";

export type BackgroundTintId = "clean" | "tinted" | "warm" | "cool";

export interface ThemeColorOption {
	id: ThemeColorId;
	label: string;
	swatch: string;
	hue: number;
	lightPrimary: string;
	lightForeground: string;
	darkPrimary: string;
	darkForeground: string;
}

export interface BackgroundTintOption {
	id: BackgroundTintId;
	label: string;
	description: string;
}

export const THEME_COLOR_STORAGE_KEY = "makaut-theme-color";
export const BG_TINT_STORAGE_KEY = "makaut-bg-tint";

export const THEME_COLORS: ThemeColorOption[] = [
	{
		id: "neutral",
		label: "Neutral",
		swatch: "oklch(0.25 0 0)",
		hue: 255,
		lightPrimary: "oklch(0.205 0 0)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.922 0 0)",
		darkForeground: "oklch(0.205 0 0)",
	},
	{
		id: "blue",
		label: "Blue",
		swatch: "oklch(0.55 0.22 258)",
		hue: 258,
		lightPrimary: "oklch(0.52 0.21 258)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.64 0.20 258)",
		darkForeground: "oklch(0.985 0 0)",
	},
	{
		id: "indigo",
		label: "Indigo",
		swatch: "oklch(0.52 0.22 275)",
		hue: 275,
		lightPrimary: "oklch(0.50 0.21 275)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.64 0.20 275)",
		darkForeground: "oklch(0.985 0 0)",
	},
	{
		id: "violet",
		label: "Violet",
		swatch: "oklch(0.54 0.22 295)",
		hue: 295,
		lightPrimary: "oklch(0.52 0.22 295)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.65 0.21 295)",
		darkForeground: "oklch(0.985 0 0)",
	},
	{
		id: "rose",
		label: "Rose",
		swatch: "oklch(0.56 0.22 14)",
		hue: 14,
		lightPrimary: "oklch(0.54 0.21 14)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.65 0.20 14)",
		darkForeground: "oklch(0.985 0 0)",
	},
	{
		id: "orange",
		label: "Orange",
		swatch: "oklch(0.62 0.20 42)",
		hue: 42,
		lightPrimary: "oklch(0.58 0.19 42)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.68 0.18 42)",
		darkForeground: "oklch(0.16 0.03 42)",
	},
	{
		id: "amber",
		label: "Amber",
		swatch: "oklch(0.66 0.17 72)",
		hue: 72,
		lightPrimary: "oklch(0.56 0.16 64)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.75 0.16 72)",
		darkForeground: "oklch(0.18 0.04 72)",
	},
	{
		id: "emerald",
		label: "Emerald",
		swatch: "oklch(0.56 0.17 156)",
		hue: 156,
		lightPrimary: "oklch(0.52 0.16 156)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.66 0.16 156)",
		darkForeground: "oklch(0.15 0.03 156)",
	},
	{
		id: "teal",
		label: "Teal",
		swatch: "oklch(0.55 0.14 184)",
		hue: 184,
		lightPrimary: "oklch(0.51 0.13 184)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.66 0.14 184)",
		darkForeground: "oklch(0.15 0.03 184)",
	},
	{
		id: "cyan",
		label: "Cyan",
		swatch: "oklch(0.56 0.15 216)",
		hue: 216,
		lightPrimary: "oklch(0.51 0.15 216)",
		lightForeground: "oklch(0.985 0 0)",
		darkPrimary: "oklch(0.68 0.15 216)",
		darkForeground: "oklch(0.15 0.03 216)",
	},
];

export const BACKGROUND_TINTS: BackgroundTintOption[] = [
	{
		id: "clean",
		label: "Clean",
		description: "Crisp neutral white and charcoal surfaces",
	},
	{
		id: "tinted",
		label: "Matched",
		description: "Soft background tint matching your theme color",
	},
	{
		id: "warm",
		label: "Warm",
		description: "Subtle warm paper and stone surface tint",
	},
	{
		id: "cool",
		label: "Cool",
		description: "Subtle cool slate and ice surface tint",
	},
];

export function getStoredThemeColor(): ThemeColorId {
	if (typeof window === "undefined") return "neutral";
	const saved = window.localStorage.getItem(THEME_COLOR_STORAGE_KEY);
	return THEME_COLORS.some((c) => c.id === saved)
		? (saved as ThemeColorId)
		: "neutral";
}

export function getStoredBackgroundTint(): BackgroundTintId {
	if (typeof window === "undefined") return "clean";
	const saved = window.localStorage.getItem(BG_TINT_STORAGE_KEY);
	return BACKGROUND_TINTS.some((t) => t.id === saved)
		? (saved as BackgroundTintId)
		: "clean";
}

function buildSurfaceVars(
	tintId: BackgroundTintId,
	themeHue: number,
	isDark: boolean,
): string {
	if (tintId === "clean") return "";

	const hue =
		tintId === "warm" ? 78 : tintId === "cool" ? 245 : themeHue;

	if (!isDark) {
		return [
			`--background: oklch(0.988 0.010 ${hue});`,
			`--card: oklch(0.996 0.005 ${hue});`,
			`--popover: oklch(0.996 0.005 ${hue});`,
			`--secondary: oklch(0.958 0.014 ${hue});`,
			`--muted: oklch(0.958 0.014 ${hue});`,
			`--accent: oklch(0.946 0.018 ${hue});`,
			`--border: oklch(0.905 0.016 ${hue});`,
			`--input: oklch(0.905 0.016 ${hue});`,
			`--sidebar: oklch(0.974 0.013 ${hue});`,
			`--sidebar-accent: oklch(0.942 0.018 ${hue});`,
			`--sidebar-border: oklch(0.902 0.016 ${hue});`,
		].join("\n  ");
	}

	return [
		`--background: oklch(0.148 0.014 ${hue});`,
		`--card: oklch(0.195 0.016 ${hue});`,
		`--popover: oklch(0.195 0.016 ${hue});`,
		`--secondary: oklch(0.255 0.018 ${hue});`,
		`--muted: oklch(0.255 0.018 ${hue});`,
		`--accent: oklch(0.270 0.022 ${hue});`,
		`--border: oklch(0.320 0.020 ${hue} / 45%);`,
		`--input: oklch(0.350 0.020 ${hue} / 55%);`,
		`--sidebar: oklch(0.180 0.016 ${hue});`,
		`--sidebar-accent: oklch(0.258 0.022 ${hue});`,
		`--sidebar-border: oklch(0.320 0.020 ${hue} / 45%);`,
	].join("\n  ");
}

export function applyThemeAppearance(
	colorId: ThemeColorId,
	tintId: BackgroundTintId,
): void {
	if (typeof document === "undefined") return;

	const color =
		THEME_COLORS.find((c) => c.id === colorId) ?? THEME_COLORS[0];

	window.localStorage.setItem(THEME_COLOR_STORAGE_KEY, color.id);
	window.localStorage.setItem(BG_TINT_STORAGE_KEY, tintId);

	const styleId = "makaut-theme-vars";
	let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
	if (!styleEl) {
		styleEl = document.createElement("style");
		styleEl.id = styleId;
		document.head.appendChild(styleEl);
	}

	if (color.id === "neutral" && tintId === "clean") {
		styleEl.textContent = "";
		return;
	}

	const lightPrimaryVars =
		color.id === "neutral"
			? ""
			: [
					`--primary: ${color.lightPrimary};`,
					`--primary-foreground: ${color.lightForeground};`,
					`--sidebar-primary: ${color.lightPrimary};`,
					`--sidebar-primary-foreground: ${color.lightForeground};`,
					`--ring: ${color.lightPrimary};`,
					`--sidebar-ring: ${color.lightPrimary};`,
				].join("\n  ");

	const darkPrimaryVars =
		color.id === "neutral"
			? ""
			: [
					`--primary: ${color.darkPrimary};`,
					`--primary-foreground: ${color.darkForeground};`,
					`--sidebar-primary: ${color.darkPrimary};`,
					`--sidebar-primary-foreground: ${color.darkForeground};`,
					`--ring: ${color.darkPrimary};`,
					`--sidebar-ring: ${color.darkPrimary};`,
				].join("\n  ");

	const lightSurfaceVars = buildSurfaceVars(tintId, color.hue, false);
	const darkSurfaceVars = buildSurfaceVars(tintId, color.hue, true);

	styleEl.textContent = `
:root {
  ${lightPrimaryVars}
  ${lightSurfaceVars}
}
@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    ${darkPrimaryVars}
    ${darkSurfaceVars}
  }
}
.dark {
  ${darkPrimaryVars}
  ${darkSurfaceVars}
}
`;
}
