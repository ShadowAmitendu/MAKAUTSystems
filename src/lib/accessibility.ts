export type FontScaleId = "default" | "large" | "xlarge";

export interface A11yPrefs {
	version: 1;
	fontScale: FontScaleId;
	highContrast: boolean;
	reduceMotion: boolean;
	readableSpacing: boolean;
	strongFocus: boolean;
	underlineLinks: boolean;
}

export type A11yToggleKey = Exclude<keyof A11yPrefs, "version" | "fontScale">;

export const A11Y_STORAGE_KEY = "makaut-a11y-prefs-v1";

export const DEFAULT_A11Y_PREFS: A11yPrefs = {
	version: 1,
	fontScale: "default",
	highContrast: false,
	reduceMotion: false,
	readableSpacing: false,
	strongFocus: false,
	underlineLinks: false,
};

export const FONT_SCALE_OPTIONS: {
	id: FontScaleId;
	label: string;
	sample: string;
}[] = [
	{ id: "default", label: "Default", sample: "100%" },
	{ id: "large", label: "Large", sample: "112%" },
	{ id: "xlarge", label: "Extra Large", sample: "125%" },
];

export const A11Y_TOGGLES: {
	key: A11yToggleKey;
	label: string;
	description: string;
}[] = [
	{
		key: "highContrast",
		label: "High contrast",
		description: "Stronger borders, muted text contrast, and focus rings",
	},
	{
		key: "reduceMotion",
		label: "Reduce motion",
		description: "Disable transitions and hover/tab animations",
	},
	{
		key: "readableSpacing",
		label: "Readable spacing",
		description: "Wider letter, word, and line spacing for easier reading",
	},
	{
		key: "strongFocus",
		label: "Strong focus outlines",
		description: "High-visibility outlines when navigating by keyboard",
	},
	{
		key: "underlineLinks",
		label: "Underline links",
		description: "Always underline links so they do not rely on color alone",
	},
];

let cachedPrefs: A11yPrefs | null = null;

export function getStoredA11yPrefs(): A11yPrefs {
	if (cachedPrefs) return cachedPrefs;
	if (typeof window === "undefined") return DEFAULT_A11Y_PREFS;

	try {
		const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
		if (!raw) {
			cachedPrefs = DEFAULT_A11Y_PREFS;
			return cachedPrefs;
		}
		const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
		if (parsed.version !== 1) {
			cachedPrefs = DEFAULT_A11Y_PREFS;
			return cachedPrefs;
		}
		const validScale = FONT_SCALE_OPTIONS.some(
			(opt) => opt.id === parsed.fontScale,
		);
		cachedPrefs = {
			version: 1,
			fontScale: validScale
				? (parsed.fontScale as FontScaleId)
				: DEFAULT_A11Y_PREFS.fontScale,
			highContrast: Boolean(parsed.highContrast),
			reduceMotion: Boolean(parsed.reduceMotion),
			readableSpacing: Boolean(parsed.readableSpacing),
			strongFocus: Boolean(parsed.strongFocus),
			underlineLinks: Boolean(parsed.underlineLinks),
		};
		return cachedPrefs;
	} catch {
		cachedPrefs = DEFAULT_A11Y_PREFS;
		return cachedPrefs;
	}
}

export function applyAccessibilityPrefs(prefs: A11yPrefs): void {
	cachedPrefs = prefs;

	if (typeof window !== "undefined") {
		try {
			window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
		} catch {
			// Ignore storage quota or private-mode errors.
		}
	}

	if (typeof document === "undefined") return;
	const root = document.documentElement;

	if (prefs.fontScale === "default") {
		root.removeAttribute("data-font-scale");
	} else {
		root.setAttribute("data-font-scale", prefs.fontScale);
	}

	const toggleAttr = (attr: string, enabled: boolean) => {
		if (enabled) {
			root.setAttribute(attr, "true");
		} else {
			root.removeAttribute(attr);
		}
	};

	toggleAttr("data-high-contrast", prefs.highContrast);
	toggleAttr("data-reduce-motion", prefs.reduceMotion);
	toggleAttr("data-readable-spacing", prefs.readableSpacing);
	toggleAttr("data-strong-focus", prefs.strongFocus);
	toggleAttr("data-underline-links", prefs.underlineLinks);
}
