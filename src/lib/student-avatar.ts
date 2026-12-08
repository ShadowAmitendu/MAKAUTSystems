import { useSyncExternalStore } from "react";

export const DEFAULT_STUDENT_AVATAR =
	"https://randomuser.me/api/portraits/men/32.jpg";
const AVATAR_STORAGE_KEY = "makaut-student-avatar";
const AVATAR_EVENT = "makaut-student-avatar-change";

let cachedAvatar: string | null = null;

export function getStoredStudentAvatar(): string {
	if (cachedAvatar) return cachedAvatar;
	if (typeof window === "undefined") return DEFAULT_STUDENT_AVATAR;
	try {
		const saved = window.localStorage.getItem(AVATAR_STORAGE_KEY);
		cachedAvatar = saved || DEFAULT_STUDENT_AVATAR;
		return cachedAvatar;
	} catch {
		return DEFAULT_STUDENT_AVATAR;
	}
}

export function setStoredStudentAvatar(src: string): void {
	cachedAvatar = src;
	if (typeof window !== "undefined") {
		try {
			window.localStorage.setItem(AVATAR_STORAGE_KEY, src);
		} catch {
			// Ignore storage quota errors.
		}
		window.dispatchEvent(new Event(AVATAR_EVENT));
	}
}

function subscribeAvatar(onStoreChange: () => void): () => void {
	window.addEventListener(AVATAR_EVENT, onStoreChange);
	window.addEventListener("storage", onStoreChange);
	return () => {
		window.removeEventListener(AVATAR_EVENT, onStoreChange);
		window.removeEventListener("storage", onStoreChange);
	};
}

export function useStudentAvatar(): string {
	return useSyncExternalStore(
		subscribeAvatar,
		getStoredStudentAvatar,
		() => DEFAULT_STUDENT_AVATAR,
	);
}
