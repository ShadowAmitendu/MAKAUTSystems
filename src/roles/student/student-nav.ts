import type { TablerIcon } from "@tabler/icons-react";
import {
	IconAlertCircle,
	IconAward,
	IconCalendarPlus,
	IconCertificate,
	IconChartBar,
	IconChecklist,
	IconClipboardList,
	IconCreditCard,
	IconDeviceDesktop,
	IconDoorExit,
	IconEye,
	IconFileAlert,
	IconFileCheck,
	IconFilePencil,
	IconFileSearch,
	IconFileText,
	IconFiles,
	IconFlask,
	IconHistory,
	IconId,
	IconLayoutGrid,
	IconMedal,
	IconUserCheck,
	IconUserPlus,
	IconUsers,
} from "@tabler/icons-react";

export type StudentNavId =
	| "dashboard"
	| "form-preview"
	| "results"
	| "change-requests"
	| "make-payment"
	| "transaction-history"
	| "apply-for-exit"
	| "profile-and-password"
	| "regular-enrollment"
	| "backlog-enrollment"
	| "exam-form"
	| "admit-card"
	| "special-supplementary"
	| "review-form"
	| "backlog-form"
	| "backlog-papers"
	| "ca-marks"
	| "pca-marks"
	| "mar"
	| "moocs-honours"
	| "mentor"
	| "open-online-exam"
	| "support"
	| "feedback";

export interface StudentNavItem {
	id: StudentNavId;
	title: string;
	icon: TablerIcon;
}

export interface StudentFormItem {
	id: StudentNavId;
	title: string;
	icon: TablerIcon;
}

export interface StudentFormGroup {
	id: string;
	title: string;
	description: string;
	icon: TablerIcon;
	items: StudentFormItem[];
}

export interface StudentNavGroup {
	label: string;
	items: StudentNavItem[];
}

export const STUDENT_NAV_GROUPS: StudentNavGroup[] = [
	{
		label: "Overview",
		items: [
			{ id: "dashboard", title: "Dashboard", icon: IconLayoutGrid },
			{ id: "results", title: "Results", icon: IconChartBar },
			{ id: "admit-card", title: "Admit card", icon: IconId },
			{ id: "form-preview", title: "Form preview", icon: IconEye },
			{
				id: "open-online-exam",
				title: "Online exam",
				icon: IconDeviceDesktop,
			},
		],
	},
	{
		label: "Payments",
		items: [
			{ id: "make-payment", title: "Make payment", icon: IconCreditCard },
			{
				id: "transaction-history",
				title: "Transaction history",
				icon: IconHistory,
			},
		],
	},
	{
		label: "Requests",
		items: [
			{
				id: "change-requests",
				title: "Change requests",
				icon: IconFilePencil,
			},
			{ id: "apply-for-exit", title: "Apply for exit", icon: IconDoorExit },
		],
	},
];

export const STUDENT_FORM_GROUPS: StudentFormGroup[] = [
	{
		id: "enrollment",
		title: "Enrollment",
		description: "Semester enrollment",
		icon: IconUserPlus,
		items: [
			{
				id: "regular-enrollment",
				title: "Regular enrollment",
				icon: IconUserCheck,
			},
			{
				id: "backlog-enrollment",
				title: "Backlog enrollment",
				icon: IconHistory,
			},
		],
	},
	{
		id: "exam",
		title: "Exam",
		description: "Exam, supplementary and review forms",
		icon: IconFileText,
		items: [
			{ id: "exam-form", title: "Exam form", icon: IconFileCheck },
			{
				id: "special-supplementary",
				title: "Special supplementary",
				icon: IconCalendarPlus,
			},
			{ id: "review-form", title: "Review form", icon: IconFileSearch },
		],
	},
	{
		id: "marks",
		title: "Marks",
		description: "CA and PCA marks",
		icon: IconClipboardList,
		items: [
			{ id: "ca-marks", title: "CA marks", icon: IconChecklist },
			{ id: "pca-marks", title: "PCA marks", icon: IconFlask },
		],
	},
	{
		id: "activities",
		title: "Activities",
		description: "MAR, MOOCs and mentor",
		icon: IconAward,
		items: [
			{ id: "mar", title: "MAR", icon: IconMedal },
			{
				id: "moocs-honours",
				title: "MOOCs for Honours",
				icon: IconCertificate,
			},
			{ id: "mentor", title: "Mentor", icon: IconUsers },
		],
	},
	{
		id: "backlog",
		title: "Backlog",
		description: "Backlog forms and papers",
		icon: IconAlertCircle,
		items: [
			{ id: "backlog-form", title: "Backlog form", icon: IconFileAlert },
			{ id: "backlog-papers", title: "Backlog papers", icon: IconFiles },
		],
	},
];

export const STUDENT_PAGE_TITLES: Record<StudentNavId, string> = {
	dashboard: "Dashboard",
	"form-preview": "Form preview",
	results: "Results",
	"change-requests": "Change requests",
	"make-payment": "Make payment",
	"transaction-history": "Transaction history",
	"apply-for-exit": "Apply for exit",
	"profile-and-password": "Profile",
	"regular-enrollment": "Regular enrollment",
	"backlog-enrollment": "Backlog enrollment",
	"exam-form": "Exam form",
	"admit-card": "Admit card",
	"special-supplementary": "Special supplementary",
	"review-form": "Review form",
	"backlog-form": "Backlog form",
	"backlog-papers": "Backlog papers",
	"ca-marks": "CA marks",
	"pca-marks": "PCA marks",
	mar: "MAR",
	"moocs-honours": "MOOCs for Honours",
	mentor: "Mentor",
	"open-online-exam": "Open online exam",
	support: "Support",
	feedback: "Feedback",
};

export function getStudentPath(
	id: StudentNavId,
	detailId?: string | null,
): string {
	if (id === "dashboard") return "/student";
	return detailId ? `/student/${id}/${detailId}` : `/student/${id}`;
}

export function getStudentNavFromPath(pathname: string): StudentNavId {
	const match = /^\/(?:student|dashboard)\/([^/]+)(?:\/[^/]+)?\/?$/i.exec(
		pathname,
	);
	if (match) {
		const slug = match[1].toLowerCase() as StudentNavId;
		if (Object.hasOwn(STUDENT_PAGE_TITLES, slug)) {
			return slug;
		}
	}
	return "dashboard";
}

export function getStudentDetailFromPath(pathname: string): string | null {
	const match = /^\/(?:student|dashboard)\/[^/]+\/([^/]+)\/?$/i.exec(
		pathname,
	);
	return match ? decodeURIComponent(match[1]) : null;
}
