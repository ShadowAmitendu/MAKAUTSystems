import { useCallback, useState } from "react";

const STORAGE_PREFIX = "makaut-state-v1:";
const memoryCache = new Map<string, unknown>();

export function readPersistedState<T>(key: string, fallback: T): T {
	const fullKey = STORAGE_PREFIX + key;
	if (memoryCache.has(fullKey)) {
		return memoryCache.get(fullKey) as T;
	}
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(fullKey);
		if (raw === null) {
			memoryCache.set(fullKey, fallback);
			return fallback;
		}
		const parsed = JSON.parse(raw) as T;
		memoryCache.set(fullKey, parsed);
		return parsed;
	} catch {
		return fallback;
	}
}

export function writePersistedState<T>(key: string, value: T): void {
	const fullKey = STORAGE_PREFIX + key;
	memoryCache.set(fullKey, value);
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(fullKey, JSON.stringify(value));
	} catch {
		// Ignore storage quota or private-mode errors.
	}
}

export function usePersistedState<T>(
	key: string,
	fallback: T,
): [T, (next: T | ((prev: T) => T)) => void] {
	const [value, setValue] = useState<T>(() => readPersistedState(key, fallback));

	const setPersisted = useCallback(
		(next: T | ((prev: T) => T)) => {
			setValue((prev) => {
				const resolved =
					typeof next === "function" ? (next as (p: T) => T)(prev) : next;
				writePersistedState(key, resolved);
				return resolved;
			});
		},
		[key],
	);

	return [value, setPersisted];
}
