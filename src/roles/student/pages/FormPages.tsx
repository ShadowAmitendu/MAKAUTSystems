import { useState } from "react";
import {
	IconCheck,
	IconChevronDown,
	IconDownload,
	IconExternalLink,
	IconFileText,
	IconPrinter,
	IconUpload,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePersistedState } from "@/lib/persisted-state";
import { StatusPill, SubpageHeader } from "./shared";

interface EnrollmentFormRow {
	id: string;
	course: string;
	semester: string;
	session: string;
	institute: string;
	status: "Completed" | "Verified";
	approvedDate: string;
}

const REGULAR_ENROLLMENT_ROWS: EnrollmentFormRow[] = [
	{
		id: "ENR-2026-7",
		course: "Bachelor of Computer Application (427)",
		semester: "Seventh Semester",
		session: "2026-27",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Completed",
		approvedDate: "14 Aug 2026",
	},
	{
		id: "ENR-2026-6",
		course: "Bachelor of Computer Application (427)",
		semester: "Sixth Semester",
		session: "2025-26",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "18 Feb 2026",
	},
	{
		id: "ENR-2025-5",
		course: "Bachelor of Computer Application (427)",
		semester: "Fifth Semester",
		session: "2025-26",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "12 Aug 2025",
	},
	{
		id: "ENR-2025-4",
		course: "Bachelor of Computer Application (427)",
		semester: "Fourth Semester",
		session: "2024-25",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "14 Feb 2025",
	},
	{
		id: "ENR-2024-3",
		course: "Bachelor of Computer Application (427)",
		semester: "Third Semester",
		session: "2024-25",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "10 Aug 2024",
	},
	{
		id: "ENR-2024-2",
		course: "Bachelor of Computer Application (427)",
		semester: "Second Semester",
		session: "2023-24",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "12 Feb 2024",
	},
	{
		id: "ENR-2023-1",
		course: "Bachelor of Computer Application (427)",
		semester: "First Semester",
		session: "2023-24",
		institute: "TECHNO INDIA (HOOGHLY CAMPUS)",
		status: "Verified",
		approvedDate: "09 Sep 2023",
	},
];

const ENROLLMENT_PAPER_SUBJECTS = [
	{ code: "BCAC701B", name: "Introduction to Machine Learning", type: "Theory", credits: 4 },
	{ code: "BCAC702", name: "Research Methodology", type: "Theory", credits: 4 },
	{ code: "BCAC703", name: "Cyber Security", type: "Theory", credits: 4 },
	{ code: "BCAC791B", name: "Machine Learning Lab", type: "Practical", credits: 2 },
	{ code: "BCAC792", name: "Research Methodology Lab", type: "Practical", credits: 2 },
	{ code: "MIM701A", name: "Consumer Behaviour", type: "Open Elective", credits: 2 },
	{ code: "MIM702A", name: "Strategic Management", type: "Open Elective", credits: 2 },
];

export function RegularEnrollmentPage({
	selectedId = null,
	onSelectDetail,
}: {
	selectedId?: string | null;
	onSelectDetail?: (detail: { id: string; label: string } | null) => void;
}) {
	const selectedForm =
		REGULAR_ENROLLMENT_ROWS.find((row) => row.id === selectedId) ?? null;

	if (selectedForm) {
		return (
			<div className="space-y-5">
				<div className="print:hidden">
					<SubpageHeader
						title={`Regular Enrollment — ${selectedForm.semester}`}
						description={`Form ID ${selectedForm.id} · Academic Session ${selectedForm.session}`}
						action={
							<Button size="sm" onClick={() => window.print()}>
								<IconPrinter className="size-3.5" aria-hidden />
								<span>Print</span>
							</Button>
						}
					/>
				</div>

				<div className="print-report-only mx-auto max-w-4xl rounded-lg border border-border bg-white p-6 text-neutral-900 shadow-sm sm:p-10">
					<div className="border-b border-neutral-300 pb-5 text-center">
						<p className="text-xs font-semibold tracking-widest text-neutral-500 uppercase">
							MAKAUT
						</p>
						<h2 className="mt-1 font-heading text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
							Maulana Abul Kalam Azad University of Technology, West Bengal
						</h2>
						<p className="text-xs text-neutral-600">
							(Formerly known as West Bengal University of Technology)
						</p>
						<p className="mt-3 inline-block border border-neutral-300 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
							Regular Enrollment Form · {selectedForm.semester} (
							{selectedForm.session})
						</p>
					</div>

					<div className="mt-6 grid gap-3 border border-neutral-300 p-4 text-sm sm:grid-cols-2">
						<div>
							<span className="text-xs text-neutral-500">Form ID</span>
							<p className="font-semibold tabular-nums">{selectedForm.id}</p>
						</div>
						<div>
							<span className="text-xs text-neutral-500">Approved Date</span>
							<p className="font-semibold tabular-nums">
								{selectedForm.approvedDate}
							</p>
						</div>
						<div>
							<span className="text-xs text-neutral-500">Student Name</span>
							<p className="font-semibold">Aarav Sen</p>
						</div>
						<div>
							<span className="text-xs text-neutral-500">Roll Number</span>
							<p className="font-semibold tabular-nums">15242723042</p>
						</div>
						<div>
							<span className="text-xs text-neutral-500">Course</span>
							<p className="font-semibold">{selectedForm.course}</p>
						</div>
						<div>
							<span className="text-xs text-neutral-500">Institute</span>
							<p className="font-semibold">{selectedForm.institute}</p>
						</div>
					</div>

					<ScrollArea className="w-full mt-6 border border-neutral-300">
						<table className="w-full text-left text-sm">
							<thead className="border-b border-neutral-300 bg-neutral-100 text-xs uppercase text-neutral-700">
								<tr>
									<th className="px-3 py-2.5 font-semibold">Sl No.</th>
									<th className="px-3 py-2.5 font-semibold">Paper Code</th>
									<th className="px-3 py-2.5 font-semibold">Subject Name</th>
									<th className="px-3 py-2.5 font-semibold">Type</th>
									<th className="px-3 py-2.5 text-right font-semibold">
										Credits
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-neutral-200">
								{ENROLLMENT_PAPER_SUBJECTS.map((sub, idx) => (
									<tr key={sub.code}>
										<td className="px-3 py-2 tabular-nums">{idx + 1}</td>
										<td className="px-3 py-2 font-medium tabular-nums">
											{sub.code}
										</td>
										<td className="px-3 py-2">{sub.name}</td>
										<td className="px-3 py-2 text-neutral-600">{sub.type}</td>
										<td className="px-3 py-2 text-right tabular-nums">
											{sub.credits}
										</td>
									</tr>
								))}
							</tbody>
							<tfoot className="border-t border-neutral-300 bg-neutral-50 font-semibold">
								<tr>
									<td colSpan={4} className="px-3 py-2 text-right">
										Total Credits
									</td>
									<td className="px-3 py-2 text-right tabular-nums">20</td>
								</tr>
							</tfoot>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>

					<div className="mt-6 space-y-2 text-xs leading-relaxed text-neutral-700">
						<p className="font-semibold text-neutral-900">Declaration</p>
						<p>
							I hereby declare that the particulars furnished above are true
							and correct to the best of my knowledge and belief, and I abide by
							the examination regulations of Maulana Abul Kalam Azad University
							of Technology, West Bengal.
						</p>
					</div>

					<div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-neutral-200 pt-6 text-xs font-semibold text-neutral-800">
						<div>
							<p>Status: {selectedForm.status}</p>
						</div>
						<div className="text-center">
							<div className="mb-1 h-px w-44 bg-neutral-400" />
							<span>Signature of Student</span>
						</div>
						<div className="text-center">
							<div className="mb-1 h-px w-48 bg-neutral-400" />
							<span>Signature of Head of Institution with Seal</span>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Regular enrollment"
				description="Semester enrollment forms across all academic years"
			/>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>
						Regular Enrollment Form — Application(s) Details
					</CardTitle>
					<CardDescription>
						Forms listed below are available for viewing against Regular
						Enrollment Form.
					</CardDescription>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-5 py-3 font-medium">Course</th>
									<th className="px-5 py-3 font-medium">Semester</th>
									<th className="px-5 py-3 font-medium">Institute</th>
									<th className="px-5 py-3 text-right font-medium">
										Edit / View
									</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{REGULAR_ENROLLMENT_ROWS.map((row) => (
									<tr key={row.id}>
										<td className="px-5 py-3 font-medium">{row.course}</td>
										<td className="px-5 py-3">
											{row.semester}{" "}
											<span className="text-xs text-muted-foreground tabular-nums">
												({row.session})
											</span>
										</td>
										<td className="px-5 py-3 text-muted-foreground">
											{row.institute}
										</td>
										<td className="px-5 py-3 text-right">
											<Button
												variant="outline"
												size="xs"
												onClick={() =>
													onSelectDetail?.({
														id: row.id,
														label: row.semester,
													})
												}>
												Edit / View
											</Button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</CardContent>
			</Card>
		</div>
	);
}

export function BacklogEnrollmentPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Backlog enrollment"
				description="Enrollment for backlog subjects from previous semesters"
			/>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>
						Backlog Enrollment Form — Application(s) Details
					</CardTitle>
					<CardDescription>
						Forms listed below are available for filling against Backlog
						Enrollment Form.
					</CardDescription>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-5 py-3 font-medium">Course</th>
									<th className="px-5 py-3 font-medium">Semester</th>
									<th className="px-5 py-3 font-medium">Institute</th>
									<th className="px-5 py-3 text-right font-medium">
										Edit / View
									</th>
								</tr>
							</thead>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
					<div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
						<IconFileText
							className="size-8 text-muted-foreground/60"
							aria-hidden
						/>
						<p className="text-sm font-medium text-destructive">
							No form found.
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}

export function ExamFormPage() {
	const [confirmed, setConfirmed] = useState(false);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Exam form"
				description="Fill and verify semester examination form"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader className="flex flex-row items-center justify-between gap-4">
					<div>
						<CardTitle>Odd Semester Examination Form 2026–27</CardTitle>
						<CardDescription>
							7th Semester · Roll 15242723042
						</CardDescription>
					</div>
					<StatusPill tone={confirmed ? "success" : "warning"}>
						{confirmed ? "Submitted" : "Ready to confirm"}
					</StatusPill>
				</CardHeader>
				<Separator />
				<CardContent className="space-y-4 pt-4 text-sm">
					<ul className="divide-y rounded-md border">
						{[
							"BCA-701 · Cloud Computing & Virtualization (Theory)",
							"BCA-702 · Information & Network Security (Theory)",
							"BCA-703 · Machine Learning Fundamentals (Theory)",
							"BCA-791 · Major Project Phase I (Practical)",
						].map((paper) => (
							<li key={paper} className="px-4 py-2.5">
								{paper}
							</li>
						))}
					</ul>
					<Button size="sm" onClick={() => setConfirmed(true)}>
						<IconCheck className="size-3.5" aria-hidden />
						<span>{confirmed ? "Form confirmed" : "Confirm & submit exam form"}</span>
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}

interface AdmitScheduleRow {
	slNo: number;
	paperCode: string;
	upid: string;
	paperName: string;
	dateTime: string;
	loginTime: string;
}

const ADMIT_SCHEDULE: AdmitScheduleRow[] = [
	{
		slNo: 1,
		paperCode: "BCAC701B",
		upid: "7000100",
		paperName: "INTRODUCTION TO MACHINE LEARNING",
		dateTime: "08-12-2026 02.00PM - 03.30PM",
		loginTime: "01:20PM",
	},
	{
		slNo: 2,
		paperCode: "BCAC702",
		upid: "7000105",
		paperName: "RESEARCH METHODOLOGY",
		dateTime: "10-12-2026 02.00PM - 03.30PM",
		loginTime: "01:20PM",
	},
	{
		slNo: 3,
		paperCode: "BCAC703",
		upid: "7000107",
		paperName: "CYBER SECURITY",
		dateTime: "12-12-2026 02.00PM - 03.30PM",
		loginTime: "01:20PM",
	},
	{
		slNo: 4,
		paperCode: "MIM701A",
		upid: "7500007",
		paperName: "CONSUMER BEHAVIOUR",
		dateTime: "14-12-2026 02.00PM - 03.30PM",
		loginTime: "01:20PM",
	},
	{
		slNo: 5,
		paperCode: "MIM702A",
		upid: "7500009",
		paperName: "STRATEGIC MANAGEMENT",
		dateTime: "16-12-2026 02.00PM - 03.30PM",
		loginTime: "01:20PM",
	},
	{
		slNo: 6,
		paperCode: "BCAC791B",
		upid: "7000103",
		paperName: "MACHINE LEARNING LAB",
		dateTime: "TO BE CONDUCTED AT COLLEGE LEVEL",
		loginTime: "",
	},
	{
		slNo: 7,
		paperCode: "BCAC792",
		upid: "7000106",
		paperName: "RESEARCH METHODOLOGY LAB",
		dateTime: "TO BE CONDUCTED AT COLLEGE LEVEL",
		loginTime: "",
	},
];

interface AdmitCardRecord {
	id: string;
	srlNo: string;
	examType: string;
	course: string;
	semester: string;
	semCode: string;
	session: string;
	examLabel: string;
}

const ADMIT_CARDS_LIST: AdmitCardRecord[] = [
	{
		id: "adm-7",
		srlNo: "202610212427",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Seventh Semester",
		semCode: "SEM-7",
		session: "2026-27",
		examLabel: "REGULAR ODD Semester Examinations 2026-27",
	},
	{
		id: "adm-6",
		srlNo: "202604118902",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Sixth Semester",
		semCode: "SEM-6",
		session: "2025-26",
		examLabel: "REGULAR EVEN Semester Examinations 2025-26",
	},
	{
		id: "adm-5",
		srlNo: "202510194412",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Fifth Semester",
		semCode: "SEM-5",
		session: "2025-26",
		examLabel: "REGULAR ODD Semester Examinations 2025-26",
	},
	{
		id: "adm-4",
		srlNo: "202504107834",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Fourth Semester",
		semCode: "SEM-4",
		session: "2024-25",
		examLabel: "REGULAR EVEN Semester Examinations 2024-25",
	},
	{
		id: "adm-3",
		srlNo: "202410162319",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Third Semester",
		semCode: "SEM-3",
		session: "2024-25",
		examLabel: "REGULAR ODD Semester Examinations 2024-25",
	},
	{
		id: "adm-2",
		srlNo: "202404095501",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "Second Semester",
		semCode: "SEM-2",
		session: "2023-24",
		examLabel: "REGULAR EVEN Semester Examinations 2023-24",
	},
	{
		id: "adm-1",
		srlNo: "202310140218",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "First Semester",
		semCode: "SEM-1",
		session: "2023-24",
		examLabel: "REGULAR ODD Semester Examinations 2023-24",
	},
];

export function AdmitCardPage({
	selectedId = null,
	onSelectDetail,
}: {
	selectedId?: string | null;
	onSelectDetail?: (detail: { id: string; label: string } | null) => void;
}) {
	const selectedAdmit =
		ADMIT_CARDS_LIST.find((item) => item.id === selectedId) ?? null;

	const downloadAdmitCard = (admit: AdmitCardRecord) => {
		const rowsHtml = ADMIT_SCHEDULE.map(
			(row) => `
      <tr>
        <td style="text-align:center">${row.slNo}</td>
        <td style="text-align:center">${row.paperCode}</td>
        <td style="text-align:center">${row.upid}</td>
        <td>${row.paperName}</td>
        <td>${row.dateTime}</td>
        <td style="text-align:center">${row.loginTime}</td>
      </tr>`,
		).join("");

		const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Admit Card : 15242723042 (${admit.semCode})</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; margin: 28px; font-size: 12px; }
    .sheet { border: 1.5px solid #222; padding: 18px; max-width: 820px; margin: auto; }
    .head { text-align: center; border-bottom: 1px solid #bbb; padding-bottom: 10px; }
    .head h1 { font-size: 15px; margin: 4px 0; }
    .head p { margin: 2px 0; font-size: 11px; }
    .meta { display: flex; justify-content: space-between; margin: 12px 0; font-weight: 600; }
    .cand { display: flex; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
    .cand-table td { padding: 3px 6px; vertical-align: top; }
    .photo-box { border: 1px solid #333; width: 96px; height: 112px; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #555; }
    .sign-box { border: 1px solid #333; width: 96px; height: 32px; margin-top: 6px; display: flex; align-items: center; justify-content: center; font-size: 10px; }
    table.sched { width: 100%; border-collapse: collapse; margin-top: 8px; }
    table.sched th, table.sched td { border: 1px solid #222; padding: 6px; font-size: 11px; }
    table.sched th { background: #f4f4f5; }
    .note { margin-top: 10px; font-size: 11px; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      <h1>MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL</h1>
      <p>(Formerly Known as West Bengal University of Technology)</p>
      <p>Main Campus: NH 12, Haringhata, Post Office - Simhat, Pin - 741249 · City Campus: BF-142, Saltlake, Sector 1, Kolkata-700064</p>
      <p style="margin-top:8px;font-weight:700;font-size:13px;">ADMIT CARD</p>
      <p style="font-weight:600;">(${admit.examLabel})</p>
      <p>(For Confidential and Individual Use Only)</p>
    </div>
    <div class="meta">
      <div>Srl No. : ${admit.srlNo}<br/>(${admit.examType.toUpperCase()})</div>
      <div>College Code : 152</div>
    </div>
    <div class="cand">
      <table class="cand-table">
        <tr><td><strong>Name of the candidate</strong></td><td>: AARAV SEN</td></tr>
        <tr><td><strong>Registration No.</strong></td><td>: 231520120418</td></tr>
        <tr><td><strong>Roll No.</strong></td><td>: 15242723042</td></tr>
        <tr><td><strong>To the examination for</strong></td><td>: BACHELOR OF COMPUTER APPLICATION (427)</td></tr>
        <tr><td><strong>Semester</strong></td><td>: ${admit.semCode}</td></tr>
      </table>
      <div>
        <div class="photo-box">PHOTO</div>
        <div class="sign-box">Signature</div>
      </div>
    </div>
    <p class="note"><strong>Note :</strong> This admit card is valid subject to the fulfillment of Rules &amp; Regulations of the University and as per WBUT Act.</p>
    <table class="sched">
      <thead>
        <tr>
          <th>Sl No.</th>
          <th>PAPER CODE</th>
          <th>UPID</th>
          <th>PAPER NAME</th>
          <th>Date &amp; Time of Examination</th>
          <th>Login starts from</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <p class="note"><strong>Please keep a copy of the Admit Card for future reference. After examinations, Admit cards will no longer be available online.</strong></p>
  </div>
</body>
</html>`;

		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `Admit-Card-15242723042-${admit.semCode}.html`;
		link.click();
		URL.revokeObjectURL(url);
	};

	if (!selectedAdmit) {
		return (
			<div className="space-y-5">
				<SubpageHeader
					title="Admit card"
					description="Select a semester examination to view or download your admit card"
				/>

				<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
					<CardHeader className="py-4">
						<CardTitle>Admit Card(s) — Semester Examinations</CardTitle>
						<CardDescription>
							Available admit cards across all admitted academic sessions
						</CardDescription>
					</CardHeader>
					<Separator />
					<CardContent className="px-0">
						<ScrollArea className="w-full">
							<table className="w-full text-left text-sm">
								<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
									<tr>
										<th className="px-5 py-3 font-medium">Exam Type</th>
										<th className="px-5 py-3 font-medium">Course</th>
										<th className="px-5 py-3 font-medium">Semester</th>
										<th className="px-5 py-3 font-medium">Session</th>
										<th className="px-5 py-3 text-right font-medium">Action</th>
									</tr>
								</thead>
								<tbody className="divide-y">
									{ADMIT_CARDS_LIST.map((item) => (
										<tr key={item.id}>
											<td className="px-5 py-3 font-medium">{item.examType}</td>
											<td className="px-5 py-3">{item.course}</td>
											<td className="px-5 py-3">{item.semester}</td>
											<td className="px-5 py-3 text-muted-foreground tabular-nums">
												{item.session}
											</td>
											<td className="px-5 py-3 text-right">
												<div className="inline-flex items-center justify-end gap-2">
													<Button
														variant="outline"
														size="xs"
														onClick={() =>
															onSelectDetail?.({
																id: item.id,
																label: item.semester,
															})
														}>
														View
													</Button>
													<Button
														variant="outline"
														size="xs"
														onClick={() => downloadAdmitCard(item)}>
														<IconDownload className="size-3.5" aria-hidden />
														<span>Download</span>
													</Button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
							<ScrollBar orientation="horizontal" />
						</ScrollArea>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="space-y-5">
			<div className="print:hidden">
				<SubpageHeader
					title={`Admit card — ${selectedAdmit.semester}`}
					description={`Examination hall ticket (${selectedAdmit.session})`}
					action={
						<>
							<Button
								variant="outline"
								size="sm"
								onClick={() => downloadAdmitCard(selectedAdmit)}>
								<IconDownload className="size-3.5" aria-hidden />
								<span>Download</span>
							</Button>
							<Button size="sm" onClick={() => window.print()}>
								<IconPrinter className="size-3.5" aria-hidden />
								<span>Print</span>
							</Button>
						</>
					}
				/>
			</div>

			<div className="print-report-only mx-auto max-w-4xl rounded-lg border border-border bg-white p-6 text-neutral-900 shadow-sm sm:p-8">
				<p className="mb-2 text-xs font-medium text-neutral-600 tabular-nums">
					Admit Card : 15242723042
				</p>

				<div className="border border-neutral-400 p-4 sm:p-6">
					<div className="border-b border-neutral-300 pb-4 text-center">
						<h2 className="font-heading text-base font-bold tracking-tight text-neutral-950 sm:text-lg">
							MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL
						</h2>
						<p className="mt-0.5 text-xs text-neutral-700">
							(Formerly Known as West Bengal University of Technology)
						</p>
						<p className="mt-1 text-[11px] text-neutral-600">
							Main Campus: NH 12, Haringhata, Post Office - Simhat, Police
							Station - Haringhata, Pin - 741249
						</p>
						<p className="text-[11px] text-neutral-600">
							City Campus: BF-142, Saltlake, Sector 1, Kolkata-700064
						</p>
						<p className="mt-3 text-sm font-bold tracking-wide text-neutral-950">
							ADMIT CARD
						</p>
						<p className="text-xs font-semibold text-neutral-800">
							({selectedAdmit.examLabel})
						</p>
						<p className="text-[11px] text-neutral-600">
							(For Confidential and Individual Use Only)
						</p>
					</div>

					<div className="mt-4 flex flex-wrap items-start justify-between gap-4 text-xs font-semibold">
						<div>
							<p className="tabular-nums">Srl No. : {selectedAdmit.srlNo}</p>
							<p>({selectedAdmit.examType.toUpperCase()})</p>
						</div>
						<p className="tabular-nums">College Code : 152</p>
					</div>

					<div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row">
						<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs sm:text-sm">
							<dt className="font-semibold text-neutral-700">
								Name of the candidate
							</dt>
							<dd className="font-semibold text-neutral-950">
								: AARAV SEN
							</dd>
							<dt className="font-semibold text-neutral-700">
								Registration No.
							</dt>
							<dd className="tabular-nums">: 231520120418</dd>
							<dt className="font-semibold text-neutral-700">Roll No.</dt>
							<dd className="font-semibold tabular-nums">: 15242723042</dd>
							<dt className="font-semibold text-neutral-700">
								To the examination for
							</dt>
							<dd>: BACHELOR OF COMPUTER APPLICATION (427)</dd>
							<dt className="font-semibold text-neutral-700">Semester</dt>
							<dd>: {selectedAdmit.semCode}</dd>
						</dl>

						<div className="flex shrink-0 flex-col items-center gap-2 self-start sm:items-end">
							<div className="flex h-28 w-24 items-center justify-center border border-neutral-400 bg-neutral-50 text-[10px] font-medium text-neutral-500">
								PHOTO
							</div>
							<div className="flex h-8 w-24 items-center justify-center border border-neutral-400 bg-neutral-50 text-[10px] text-neutral-600">
								Signature
							</div>
							<div className="pt-2 text-center">
								<div className="mb-1 h-px w-36 bg-neutral-500" />
								<span className="text-[11px] font-semibold">
									Controller of Examinations
								</span>
							</div>
						</div>
					</div>

					<p className="mt-4 text-[11px] text-neutral-700">
						<strong>Note :</strong> This admit card is valid subject to the
						fulfillment of Rules &amp; Regulations of the University and as per
						WBUT Act.
					</p>

					<ScrollArea className="w-full mt-2 border border-neutral-400">
						<table className="w-full text-left text-xs">
							<thead className="border-b border-neutral-400 bg-neutral-100 text-neutral-900">
								<tr>
									<th className="border-r border-neutral-300 px-2.5 py-2 text-center font-semibold">
										Sl No.
									</th>
									<th className="border-r border-neutral-300 px-2.5 py-2 text-center font-semibold">
										PAPER CODE
									</th>
									<th className="border-r border-neutral-300 px-2.5 py-2 text-center font-semibold">
										UPID
									</th>
									<th className="border-r border-neutral-300 px-2.5 py-2 font-semibold">
										PAPER NAME
									</th>
									<th className="border-r border-neutral-300 px-2.5 py-2 font-semibold">
										Date &amp; Time of Examination
									</th>
									<th className="px-2.5 py-2 text-center font-semibold">
										Login starts from
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-neutral-300">
								{ADMIT_SCHEDULE.map((row) => (
									<tr key={row.paperCode}>
										<td className="border-r border-neutral-300 px-2.5 py-2 text-center tabular-nums">
											{row.slNo}
										</td>
										<td className="border-r border-neutral-300 px-2.5 py-2 text-center font-medium tabular-nums">
											{row.paperCode}
										</td>
										<td className="border-r border-neutral-300 px-2.5 py-2 text-center tabular-nums">
											{row.upid}
										</td>
										<td className="border-r border-neutral-300 px-2.5 py-2 font-medium">
											{row.paperName}
										</td>
										<td className="border-r border-neutral-300 px-2.5 py-2 tabular-nums">
											{row.dateTime}
										</td>
										<td className="px-2.5 py-2 text-center tabular-nums">
											{row.loginTime}
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>

					<div className="mt-3 space-y-1 text-[11px] leading-relaxed text-neutral-700">
						<p>
							Please follow guidelines vide university examination notifications.
						</p>
						<p className="font-semibold text-neutral-900">
							Please keep a copy of the Admit Card for future reference. After
							examinations, Admit cards will no longer be available online.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export function SpecialSupplementaryPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Special supplementary"
				description="Special supplementary examination application"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader className="flex flex-row items-center justify-between gap-4">
					<div>
						<CardTitle>Special supplementary window</CardTitle>
						<CardDescription>Academic Session 2026–27</CardDescription>
					</div>
					<StatusPill>Not applicable</StatusPill>
				</CardHeader>
				<CardContent className="text-sm text-muted-foreground">
					Special supplementary forms are available only for final-year
					students with eligible uncleared papers.
				</CardContent>
			</Card>
		</div>
	);
}

export function ReviewFormPage() {
	const [paperCode, setPaperCode] = useState("");
	const [submitted, setSubmitted] = useState(false);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Review form"
				description="Post-publication review (PPR) / scrutiny application"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader>
					<CardTitle>Apply for answer script review</CardTitle>
					<CardDescription>
						Fee: ₹200 per paper · Applicable within 7 days of result publication
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							if (paperCode.trim()) setSubmitted(true);
						}}
						className="max-w-md space-y-3">
						<div className="space-y-1.5">
							<Label htmlFor="review-paper">Paper code</Label>
							<Input
								id="review-paper"
								placeholder="e.g. BCA-602"
								value={paperCode}
								onChange={(e) => {
									setPaperCode(e.target.value);
									setSubmitted(false);
								}}
							/>
						</div>
						{submitted && (
							<p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
								Review application saved for {paperCode.toUpperCase()}.
							</p>
						)}
						<Button type="submit" size="sm">
							Submit review request
						</Button>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}

export function BacklogFormPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Backlog form"
				description="Submit backlog examination form for uncleared papers"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader className="flex flex-row items-center justify-between gap-4">
					<div>
						<CardTitle>Backlog examination form</CardTitle>
						<CardDescription>Odd Semester 2026–27</CardDescription>
					</div>
					<StatusPill tone="success">No backlog papers</StatusPill>
				</CardHeader>
				<CardContent className="text-sm text-muted-foreground">
					All previous semester papers are cleared. No backlog form submission is
					required.
				</CardContent>
			</Card>
		</div>
	);
}

export function BacklogPapersPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Backlog papers"
				description="History of backlog subjects and clearance status"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader>
					<CardTitle>Backlog record</CardTitle>
					<CardDescription>Semesters 1 through 6</CardDescription>
				</CardHeader>
				<CardContent className="text-sm text-muted-foreground">
					Zero active backlog papers on record for Roll 15242723042.
				</CardContent>
			</Card>
		</div>
	);
}

interface CaMarkRow {
	code: string;
	name: string;
	ca1: number | null;
	ca2: number | null;
	ca3: number | null;
	ca4: number | null;
	teacher: string;
}

interface CaSemesterData {
	id: string;
	label: string;
	heading: string;
	session: string;
	rows: CaMarkRow[];
}

const CA_MARKS_BY_SEMESTER: CaSemesterData[] = [
	{
		id: "sem-7",
		label: "7th Sem",
		heading: "Seventh Semester",
		session: "2026-27",
		rows: [
			{
				code: "BCAC701B(7000100)",
				name: "INTRODUCTION TO MACHINE LEARNING",
				ca1: 25,
				ca2: null,
				ca3: null,
				ca4: null,
				teacher: "SAUMYA SEN",
			},
			{
				code: "BCAC702(7000105)",
				name: "RESEARCH METHODOLOGY",
				ca1: 24,
				ca2: null,
				ca3: null,
				ca4: null,
				teacher: "Shyam Sunder Mahapatra",
			},
			{
				code: "BCAC703(7000107)",
				name: "CYBER SECURITY",
				ca1: 23,
				ca2: null,
				ca3: null,
				ca4: null,
				teacher: "MS. SANCHARI BASU",
			},
			{
				code: "MIM701A(7500007)",
				name: "CONSUMER BEHAVIOUR",
				ca1: 21,
				ca2: null,
				ca3: null,
				ca4: null,
				teacher: "RAJAT KUMAR BHOWMICK",
			},
			{
				code: "MIM702A(7500009)",
				name: "STRATEGIC MANAGEMENT",
				ca1: 25,
				ca2: null,
				ca3: null,
				ca4: null,
				teacher: "MR. DIPON MITRA",
			},
		],
	},
	{
		id: "sem-6",
		label: "6th Sem",
		heading: "Sixth Semester",
		session: "2025-26",
		rows: [
			{
				code: "BCAC601",
				name: "SOFTWARE ENGINEERING",
				ca1: 24,
				ca2: 23,
				ca3: 24,
				ca4: 25,
				teacher: "PROF. S. CHATTERJEE",
			},
			{
				code: "BCAC602",
				name: "COMPUTER NETWORKS",
				ca1: 22,
				ca2: 24,
				ca3: 23,
				ca4: 24,
				teacher: "MS. SANCHARI BASU",
			},
			{
				code: "BCAC603",
				name: "WEB TECHNOLOGIES",
				ca1: 25,
				ca2: 24,
				ca3: 25,
				ca4: 24,
				teacher: "SAUMYA SEN",
			},
		],
	},
	{
		id: "sem-5",
		label: "5th Sem",
		heading: "Fifth Semester",
		session: "2025-26",
		rows: [
			{
				code: "BCAC501",
				name: "DATABASE MANAGEMENT SYSTEMS",
				ca1: 23,
				ca2: 24,
				ca3: 22,
				ca4: 24,
				teacher: "SHYAM SUNDER MAHAPATRA",
			},
			{
				code: "BCAC502",
				name: "OPERATING SYSTEMS",
				ca1: 22,
				ca2: 23,
				ca3: 24,
				ca4: 23,
				teacher: "MR. DIPON MITRA",
			},
			{
				code: "BCAC503",
				name: "JAVA PROGRAMMING",
				ca1: 24,
				ca2: 25,
				ca3: 24,
				ca4: 25,
				teacher: "SAUMYA SEN",
			},
		],
	},
	{
		id: "sem-4",
		label: "4th Sem",
		heading: "Fourth Semester",
		session: "2024-25",
		rows: [
			{
				code: "BCAC401",
				name: "DESIGN & ANALYSIS OF ALGORITHMS",
				ca1: 22,
				ca2: 23,
				ca3: 24,
				ca4: 24,
				teacher: "SAUMYA SEN",
			},
			{
				code: "BCAC402",
				name: "COMPUTER GRAPHICS",
				ca1: 23,
				ca2: 22,
				ca3: 23,
				ca4: 24,
				teacher: "PROF. S. CHATTERJEE",
			},
		],
	},
	{
		id: "sem-3",
		label: "3rd Sem",
		heading: "Third Semester",
		session: "2024-25",
		rows: [
			{
				code: "BCAC301",
				name: "DATA STRUCTURES",
				ca1: 24,
				ca2: 24,
				ca3: 23,
				ca4: 25,
				teacher: "SHYAM SUNDER MAHAPATRA",
			},
			{
				code: "BCAC302",
				name: "OBJECT ORIENTED PROGRAMMING",
				ca1: 23,
				ca2: 24,
				ca3: 24,
				ca4: 24,
				teacher: "SAUMYA SEN",
			},
		],
	},
	{
		id: "sem-2",
		label: "2nd Sem",
		heading: "Second Semester",
		session: "2023-24",
		rows: [
			{
				code: "BCAC201",
				name: "COMPUTER ARCHITECTURE",
				ca1: 22,
				ca2: 23,
				ca3: 22,
				ca4: 23,
				teacher: "MR. DIPON MITRA",
			},
			{
				code: "BCAC202",
				name: "DISCRETE STRUCTURES",
				ca1: 23,
				ca2: 24,
				ca3: 23,
				ca4: 24,
				teacher: "RAJAT KUMAR BHOWMICK",
			},
		],
	},
	{
		id: "sem-1",
		label: "1st Sem",
		heading: "First Semester",
		session: "2023-24",
		rows: [
			{
				code: "BCAC101",
				name: "PROGRAMMING FOR PROBLEM SOLVING",
				ca1: 24,
				ca2: 24,
				ca3: 25,
				ca4: 24,
				teacher: "SAUMYA SEN",
			},
			{
				code: "BCAC102",
				name: "DIGITAL ELECTRONICS",
				ca1: 22,
				ca2: 23,
				ca3: 23,
				ca4: 24,
				teacher: "PROF. S. CHATTERJEE",
			},
		],
	},
];

export function CaMarksPage() {
	const [selectedSem, setSelectedSem] = usePersistedState(
		"ca-marks:sem",
		CA_MARKS_BY_SEMESTER[0].id,
	);
	const current =
		CA_MARKS_BY_SEMESTER.find((item) => item.id === selectedSem) ??
		CA_MARKS_BY_SEMESTER[0];

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Continuous Assessment Marks"
				description="Continuous Assessment (CA1–CA4) marks out of 25 across all semesters"
			/>

			<ScrollArea className="w-full pb-1">
				<Tabs
					value={selectedSem}
					onValueChange={(value: unknown) => {
						if (typeof value === "string") setSelectedSem(value);
					}}>
					<TabsList aria-label="Semester CA marks">
						{CA_MARKS_BY_SEMESTER.map((sem) => (
							<TabsTrigger key={sem.id} value={sem.id}>
								{sem.label}
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>{current.heading}</CardTitle>
					<CardDescription>Academic Session {current.session}</CardDescription>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-4 py-3 font-medium">
										Paper Code (Unique Code)
									</th>
									<th className="px-4 py-3 font-medium">Paper Name</th>
									<th className="px-4 py-3 text-right font-medium">CA 1</th>
									<th className="px-4 py-3 text-right font-medium">CA 2</th>
									<th className="px-4 py-3 text-right font-medium">CA 3</th>
									<th className="px-4 py-3 text-right font-medium">CA 4</th>
									<th className="px-4 py-3 font-medium">Responsible Teacher</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{current.rows.map((row) => (
									<tr key={row.code}>
										<td className="px-4 py-3 font-medium tabular-nums">
											{row.code}
										</td>
										<td className="px-4 py-3">{row.name}</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.ca1 ?? "—"}
										</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.ca2 ?? "—"}
										</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.ca3 ?? "—"}
										</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.ca4 ?? "—"}
										</td>
										<td className="px-4 py-3 text-muted-foreground">
											{row.teacher}
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</CardContent>
			</Card>
		</div>
	);
}

interface PcaMarkRow {
	code: string;
	name: string;
	pa1: number | null;
	pa2: number | null;
	teacher: string;
}

interface PcaSemesterData {
	id: string;
	label: string;
	heading: string;
	session: string;
	rows: PcaMarkRow[];
}

const PCA_MARKS_BY_SEMESTER: PcaSemesterData[] = [
	{
		id: "sem-7",
		label: "7th Sem",
		heading: "Seventh Semester",
		session: "2026-27",
		rows: [
			{
				code: "BCAC791B(7000103)",
				name: "MACHINE LEARNING LAB",
				pa1: 38,
				pa2: null,
				teacher: "SAUMYA SEN",
			},
			{
				code: "BCAC792(7000106)",
				name: "RESEARCH METHODOLOGY LAB",
				pa1: 39,
				pa2: null,
				teacher: "SUBHENDU SAHA",
			},
		],
	},
	{
		id: "sem-6",
		label: "6th Sem",
		heading: "Sixth Semester",
		session: "2025-26",
		rows: [
			{
				code: "BCAC691",
				name: "WEB TECHNOLOGIES LAB",
				pa1: 38,
				pa2: 39,
				teacher: "SAUMYA SEN",
			},
			{
				code: "BCAC692",
				name: "MINI PROJECT LAB",
				pa1: 37,
				pa2: 38,
				teacher: "SUBHENDU SAHA",
			},
		],
	},
	{
		id: "sem-5",
		label: "5th Sem",
		heading: "Fifth Semester",
		session: "2025-26",
		rows: [
			{
				code: "BCAC591",
				name: "DATABASE MANAGEMENT SYSTEMS LAB",
				pa1: 37,
				pa2: 39,
				teacher: "SHYAM SUNDER MAHAPATRA",
			},
			{
				code: "BCAC592",
				name: "JAVA PROGRAMMING LAB",
				pa1: 38,
				pa2: 38,
				teacher: "SAUMYA SEN",
			},
		],
	},
	{
		id: "sem-4",
		label: "4th Sem",
		heading: "Fourth Semester",
		session: "2024-25",
		rows: [
			{
				code: "BCAC491",
				name: "ALGORITHMS LAB",
				pa1: 36,
				pa2: 38,
				teacher: "SAUMYA SEN",
			},
		],
	},
	{
		id: "sem-3",
		label: "3rd Sem",
		heading: "Third Semester",
		session: "2024-25",
		rows: [
			{
				code: "BCAC391",
				name: "DATA STRUCTURES LAB",
				pa1: 37,
				pa2: 39,
				teacher: "SHYAM SUNDER MAHAPATRA",
			},
		],
	},
	{
		id: "sem-2",
		label: "2nd Sem",
		heading: "Second Semester",
		session: "2023-24",
		rows: [
			{
				code: "BCAC291",
				name: "PROGRAMMING IN C LAB",
				pa1: 36,
				pa2: 37,
				teacher: "SUBHENDU SAHA",
			},
		],
	},
	{
		id: "sem-1",
		label: "1st Sem",
		heading: "First Semester",
		session: "2023-24",
		rows: [
			{
				code: "BCAC191",
				name: "DIGITAL ELECTRONICS LAB",
				pa1: 35,
				pa2: 37,
				teacher: "PROF. S. CHATTERJEE",
			},
		],
	},
];

export function PcaMarksPage() {
	const [selectedSem, setSelectedSem] = usePersistedState(
		"pca-marks:sem",
		PCA_MARKS_BY_SEMESTER[0].id,
	);
	const current =
		PCA_MARKS_BY_SEMESTER.find((item) => item.id === selectedSem) ??
		PCA_MARKS_BY_SEMESTER[0];

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Practical Assessment Marks"
				description="Practical Continuous Assessment (PA 1–PA 2) marks across all semesters"
			/>

			<ScrollArea className="w-full pb-1">
				<Tabs
					value={selectedSem}
					onValueChange={(value: unknown) => {
						if (typeof value === "string") setSelectedSem(value);
					}}>
					<TabsList aria-label="Semester practical marks">
						{PCA_MARKS_BY_SEMESTER.map((sem) => (
							<TabsTrigger key={sem.id} value={sem.id}>
								{sem.label}
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>{current.heading}</CardTitle>
					<CardDescription>Academic Session {current.session}</CardDescription>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-4 py-3 font-medium">
										Paper Code (Unique Code)
									</th>
									<th className="px-4 py-3 font-medium">Paper Name</th>
									<th className="px-4 py-3 text-right font-medium">PA 1</th>
									<th className="px-4 py-3 text-right font-medium">PA 2</th>
									<th className="px-4 py-3 font-medium">Responsible Teacher</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{current.rows.map((row) => (
									<tr key={row.code}>
										<td className="px-4 py-3 font-medium tabular-nums">
											{row.code}
										</td>
										<td className="px-4 py-3">{row.name}</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.pa1 ?? "—"}
										</td>
										<td className="px-4 py-3 text-right tabular-nums">
											{row.pa2 ?? "—"}
										</td>
										<td className="px-4 py-3 text-muted-foreground">
											{row.teacher}
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</CardContent>
			</Card>
		</div>
	);
}

interface MarActivityRow {
	slNo: number;
	activity: string;
	description: string;
	points: number;
	participated: number;
	acquired: number;
	maxAllowed: number;
	totalAcquired: number;
	permissible: number;
}

interface MarSessionReport {
	session: string;
	status: "Qualified" | "In progress";
	note: string;
	rows: MarActivityRow[];
}

const MAR_REPORTS: MarSessionReport[] = [
	{
		session: "2023-24",
		status: "Qualified",
		note: "Qualifying Points for MAR is minimum 25 Permissible Points upto 2023-24 Session.",
		rows: [
			{
				slNo: 1,
				activity: "MOOCS (SWAYAM/NPTEL/Spoken Tutorial) per course",
				description: "For 2 weeks / 10 hours - (5 Points)",
				points: 5,
				participated: 1,
				acquired: 5,
				maxAllowed: 5,
				totalAcquired: 5,
				permissible: 5,
			},
			{
				slNo: 2,
				activity: "Participation in Debate / Group Discussion / Tech quiz / Quiz",
				description:
					"Participation in Debate / Group Discussion / Workshop / Tech quiz / Music / Dance / Drama / Elocution / Quiz / Seminar / Painting / Performing Arts / Photography / Film Making",
				points: 10,
				participated: 2,
				acquired: 20,
				maxAllowed: 20,
				totalAcquired: 20,
				permissible: 20,
			},
		],
	},
	{
		session: "2024-25",
		status: "Qualified",
		note: "Qualifying Points for MAR is minimum 25 Permissible Points for 2024-25 Session.",
		rows: [
			{
				slNo: 1,
				activity: "Tech Fest / Hackathon Participation",
				description: "University / Inter-college Hackathon & Coding Event",
				points: 10,
				participated: 2,
				acquired: 20,
				maxAllowed: 20,
				totalAcquired: 20,
				permissible: 20,
			},
			{
				slNo: 2,
				activity: "MOOCS (SWAYAM/NPTEL/Spoken Tutorial) per course",
				description: "For 2 weeks / 10 hours certification",
				points: 5,
				participated: 1,
				acquired: 5,
				maxAllowed: 5,
				totalAcquired: 5,
				permissible: 5,
			},
		],
	},
	{
		session: "2025-26",
		status: "Qualified",
		note: "Qualifying Points for MAR is minimum 25 Permissible Points for 2025-26 Session.",
		rows: [
			{
				slNo: 1,
				activity: "Community Service / NSS / Tree Plantation",
				description: "Departmental NSS outreach and sustainability drive",
				points: 10,
				participated: 2,
				acquired: 20,
				maxAllowed: 20,
				totalAcquired: 20,
				permissible: 20,
			},
			{
				slNo: 2,
				activity: "Department Seminar / Workshop Presentation",
				description: "Technical seminar presentation & workshop participation",
				points: 5,
				participated: 1,
				acquired: 5,
				maxAllowed: 5,
				totalAcquired: 5,
				permissible: 5,
			},
		],
	},
	{
		session: "2026-27",
		status: "In progress",
		note: "Qualifying Points for MAR is minimum 25 Permissible Points for 2026-27 Session.",
		rows: [],
	},
];

const MAR_YEARLY_MAX = 25;

export function MarPage({
	selectedId = null,
	onSelectDetail,
}: {
	selectedId?: string | null;
	onSelectDetail?: (detail: { id: string; label: string } | null) => void;
}) {
	const selectedReport =
		MAR_REPORTS.find((item) => item.session === selectedId) ?? null;

	const getTotals = (report: MarSessionReport) => {
		const totalAcquired = report.rows.reduce(
			(sum, row) => sum + row.totalAcquired,
			0,
		);
		const totalPermissible = Math.min(
			MAR_YEARLY_MAX,
			report.rows.reduce((sum, row) => sum + row.permissible, 0),
		);
		return { totalAcquired, totalPermissible };
	};

	const downloadMarReport = (report: MarSessionReport) => {
		const { totalAcquired, totalPermissible } = getTotals(report);
		const rowsHtml = report.rows
			.map(
				(row) => `
      <tr>
        <td>${row.slNo}</td>
        <td><strong>${row.activity}</strong><br/><small>${row.description}</small></td>
        <td style="text-align:right">${row.points}</td>
        <td style="text-align:right">${row.participated}</td>
        <td style="text-align:right">${row.acquired}</td>
        <td style="text-align:right">${row.maxAllowed}</td>
        <td style="text-align:right">${row.totalAcquired}</td>
        <td style="text-align:right"><strong>${row.permissible}</strong></td>
      </tr>`,
			)
			.join("");

		const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>MAR Report ${report.session} - 15242723042</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; margin: 32px; font-size: 13px; }
    .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th, td { border: 1px solid #333; padding: 8px; vertical-align: top; }
    th { background: #f4f4f5; text-align: left; font-size: 12px; }
    tfoot td { font-weight: 700; background: #fafafa; }
    .note { margin-top: 16px; font-weight: 600; }
    .signs { display: flex; justify-content: space-between; margin-top: 56px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="meta">
    <div><strong>Student Roll No :</strong> 15242723042</div>
    <div><strong>Student Name :</strong> AARAV SEN</div>
    <div><strong>Course Name :</strong> Bachelor of Computer Application</div>
    <div><strong>Institute Name :</strong> TECHNO INDIA (HOOGHLY CAMPUS)</div>
    <div><strong>Session :</strong> ${report.session}</div>
    <div><strong>Status :</strong> ${report.status}</div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Sl no.</th>
        <th>Activity</th>
        <th style="text-align:right">Points</th>
        <th style="text-align:right">No of Times Participated</th>
        <th style="text-align:right">Points Acquired</th>
        <th style="text-align:right">Max Points Allowed</th>
        <th style="text-align:right">Total Acquired Points</th>
        <th style="text-align:right">Permissible Points</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
    <tfoot>
      <tr>
        <td colspan="6" style="text-align:right">Total Points</td>
        <td style="text-align:right">${totalAcquired}</td>
        <td style="text-align:right">${totalPermissible}</td>
      </tr>
    </tfoot>
  </table>
  <p class="note">Note : ${report.note}<br/>Status : ${report.status}</p>
  <div class="signs">
    <span>Signature of Student</span>
    <span>Signature of HoD</span>
    <span>Signature of SPOC With Official Seal</span>
  </div>
</body>
</html>`;

		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `MAR-Report-${report.session}.html`;
		link.click();
		URL.revokeObjectURL(url);
	};

	if (!selectedReport) {
		return (
			<div className="space-y-5">
				<SubpageHeader
					title="Student Activity MAR"
					description="Select an academic session to view or download your MAR report"
				/>

				<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
					<CardHeader className="py-4">
						<CardTitle>MAR Reports — Academic Sessions</CardTitle>
						<CardDescription>
							Mandatory Additional Requirements (MAR) activity records across all
							academic years
						</CardDescription>
					</CardHeader>
					<Separator />
					<CardContent className="px-0">
						<ScrollArea className="w-full">
							<table className="w-full text-left text-sm">
								<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
									<tr>
										<th className="px-5 py-3 font-medium">Academic Session</th>
										<th className="px-5 py-3 font-medium">Activities</th>
										<th className="px-5 py-3 font-medium">
											Permissible Points
										</th>
										<th className="px-5 py-3 font-medium">Status</th>
										<th className="px-5 py-3 text-right font-medium">Action</th>
									</tr>
								</thead>
								<tbody className="divide-y">
									{MAR_REPORTS.map((item) => {
										const { totalPermissible } = getTotals(item);
										const hasData = item.rows.length > 0;
										return (
											<tr key={item.session}>
												<td className="px-5 py-3 font-medium tabular-nums">
													{item.session}
												</td>
												<td className="px-5 py-3 text-muted-foreground">
													{hasData
														? `${item.rows.length} activities`
														: "Nothing uploaded"}
												</td>
												<td className="px-5 py-3 tabular-nums">
													{totalPermissible} / {MAR_YEARLY_MAX} pts
												</td>
												<td className="px-5 py-3">
													<StatusPill
														tone={
															!hasData
																? "neutral"
																: item.status === "Qualified"
																	? "success"
																	: "warning"
														}>
														{!hasData ? "Nothing uploaded" : item.status}
													</StatusPill>
												</td>
												<td className="px-5 py-3 text-right">
													<div className="inline-flex items-center justify-end gap-2">
														<Button
															variant="outline"
															size="xs"
															onClick={() =>
																onSelectDetail?.({
																	id: item.session,
																	label: item.session,
																})
															}>
															View
														</Button>
														<Button
															variant="outline"
															size="xs"
															disabled={!hasData}
															onClick={() => downloadMarReport(item)}>
															<IconDownload className="size-3.5" aria-hidden />
															<span>Download</span>
														</Button>
													</div>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
							<ScrollBar orientation="horizontal" />
						</ScrollArea>
					</CardContent>
				</Card>
			</div>
		);
	}

	const { totalAcquired, totalPermissible } = getTotals(selectedReport);

	return (
		<div className="space-y-5">
			<div className="print:hidden">
				<SubpageHeader
					title={`Student Activity MAR — ${selectedReport.session}`}
					description="Mandatory Additional Requirements (MAR) report for this academic session"
					action={
						<>
							<StatusPill
								tone={
									selectedReport.rows.length === 0
										? "neutral"
										: selectedReport.status === "Qualified"
											? "success"
											: "warning"
								}>
								{selectedReport.rows.length === 0
									? "Nothing uploaded"
									: `Status: ${selectedReport.status}`}
							</StatusPill>
							<Button
								variant="outline"
								size="sm"
								disabled={selectedReport.rows.length === 0}
								onClick={() => downloadMarReport(selectedReport)}>
								<IconDownload className="size-3.5" aria-hidden />
								<span>Download MAR</span>
							</Button>
							<Button
								variant="outline"
								size="sm"
								disabled={selectedReport.rows.length === 0}
								onClick={() => window.print()}>
								<IconPrinter className="size-3.5" aria-hidden />
								<span>Print</span>
							</Button>
						</>
					}
				/>
			</div>

			<div className="grid gap-4 sm:grid-cols-3">
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Student</CardDescription>
						<CardTitle className="text-sm font-semibold">
							Aarav Sen
						</CardTitle>
						<CardDescription className="text-xs tabular-nums">
							Roll 15242723042 · BCA
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Institute</CardDescription>
						<CardTitle className="text-sm font-semibold">
							Techno India (Hooghly Campus)
						</CardTitle>
						<CardDescription className="text-xs">
							Session {selectedReport.session}
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Permissible Points</CardDescription>
						<CardTitle className="text-lg tabular-nums">
							{totalPermissible} / {MAR_YEARLY_MAX} pts
						</CardTitle>
						<CardDescription className="text-xs tabular-nums">
							Total acquired: {totalAcquired} pts
						</CardDescription>
					</CardHeader>
				</Card>
			</div>

			<Card
				size="sm"
				className="print-report-only gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>MAR Report — {selectedReport.session}</CardTitle>
					<CardDescription>{selectedReport.note}</CardDescription>
					<div className="hidden grid-cols-2 gap-x-6 gap-y-1 pt-2 text-xs text-black print:grid">
						<p>
							<strong>Student Roll No:</strong> 15242723042
						</p>
						<p>
							<strong>Student Name:</strong> AARAV SEN
						</p>
						<p>
							<strong>Course Name:</strong> Bachelor of Computer Application
						</p>
						<p>
							<strong>Institute Name:</strong> TECHNO INDIA (HOOGHLY CAMPUS)
						</p>
					</div>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					{selectedReport.rows.length === 0 ? (
						<div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
							<IconFileText
								className="size-8 text-muted-foreground/60"
								aria-hidden
							/>
							<p className="text-sm font-medium text-foreground">
								Nothing uploaded
							</p>
							<p className="text-xs text-muted-foreground">
								No MAR activities have been uploaded for {selectedReport.session}{" "}
								yet.
							</p>
						</div>
					) : (
						<>
							<ScrollArea className="w-full">
								<table className="w-full text-left text-sm">
									<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
										<tr>
											<th className="px-4 py-3 font-medium">Sl no.</th>
											<th className="px-4 py-3 font-medium">Activity</th>
											<th className="px-4 py-3 text-right font-medium">
												Points
											</th>
											<th className="px-4 py-3 text-right font-medium">
												Participated
											</th>
											<th className="px-4 py-3 text-right font-medium">
												Acquired
											</th>
											<th className="px-4 py-3 text-right font-medium">
												Max Allowed
											</th>
											<th className="px-4 py-3 text-right font-medium">
												Total Acquired
											</th>
											<th className="px-4 py-3 text-right font-medium">
												Permissible
											</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{selectedReport.rows.map((row) => (
											<tr key={row.slNo}>
												<td className="px-4 py-3 align-top text-muted-foreground tabular-nums">
													{row.slNo}
												</td>
												<td className="max-w-md px-4 py-3 align-top">
													<p className="font-medium text-foreground">
														{row.activity}
													</p>
													<p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
														{row.description}
													</p>
												</td>
												<td className="px-4 py-3 text-right align-top tabular-nums">
													{row.points}
												</td>
												<td className="px-4 py-3 text-right align-top tabular-nums">
													{row.participated}
												</td>
												<td className="px-4 py-3 text-right align-top tabular-nums">
													{row.acquired}
												</td>
												<td className="px-4 py-3 text-right align-top tabular-nums">
													{row.maxAllowed}
												</td>
												<td className="px-4 py-3 text-right align-top tabular-nums">
													{row.totalAcquired}
												</td>
												<td className="px-4 py-3 text-right align-top font-semibold tabular-nums">
													{row.permissible}
												</td>
											</tr>
										))}
									</tbody>
									<tfoot className="border-t bg-muted/30 font-semibold">
										<tr>
											<td colSpan={6} className="px-4 py-3 text-right">
												Total Points
											</td>
											<td className="px-4 py-3 text-right tabular-nums">
												{totalAcquired}
											</td>
											<td className="px-4 py-3 text-right tabular-nums">
												{totalPermissible}
											</td>
										</tr>
									</tfoot>
								</table>
								<ScrollBar orientation="horizontal" />
							</ScrollArea>
							<div className="hidden justify-between px-5 pt-12 pb-6 text-xs font-semibold text-black print:flex">
								<span>Signature of Student</span>
								<span>Signature of HoD</span>
								<span>Signature of SPOC With Official Seal</span>
							</div>
						</>
					)}
				</CardContent>
			</Card>
		</div>
	);
}

const MOOC_PLATFORMS = [
	"NPTEL",
	"SWAYAM",
	"Coursera",
	"EdX",
	"Udemy",
	"Simplilearn",
	"Others",
] as const;

const MOOC_DURATIONS = [
	"Courses of 4 weeks to 7 weeks",
	"Courses of 8 weeks to 11 weeks",
	"Courses of 12 weeks to 15 weeks",
	"Courses of 16 weeks or more",
	"8 Hours",
	"16 Hours",
	"24 Hours",
	"32 Hours",
] as const;

interface MoocEntryRecord {
	id: string;
	title: string;
	session: string;
	creditEarned: number;
	platform: string;
	duration: string;
	joiningDate: string;
	completionDate: string;
	documentName: string;
	verificationUrl: string;
}

const INITIAL_MOOCS: MoocEntryRecord[] = [
	{
		id: "mooc-1",
		title: "Cloud Computing",
		session: "2025-26",
		creditEarned: 3,
		platform: "NPTEL",
		duration: "Courses of 12 weeks to 15 weeks",
		joiningDate: "2025-07-21",
		completionDate: "2025-10-18",
		documentName: "nptel-cloud-computing.pdf",
		verificationUrl: "https://nptel.ac.in",
	},
	{
		id: "mooc-2",
		title: "Introduction to Machine Learning",
		session: "2025-26",
		creditEarned: 3,
		platform: "SWAYAM",
		duration: "Courses of 8 weeks to 11 weeks",
		joiningDate: "2026-01-19",
		completionDate: "2026-03-28",
		documentName: "swayam-ml-cert.pdf",
		verificationUrl: "https://swayam.gov.in",
	},
];

export function MoocsHonoursPage() {
	const [entries, setEntries] = useState<MoocEntryRecord[]>(INITIAL_MOOCS);
	const [title, setTitle] = useState("");
	const [platform, setPlatform] = useState<string>("");
	const [duration, setDuration] = useState<string>("");
	const [creditEarned, setCreditEarned] = useState("");
	const [joiningDate, setJoiningDate] = useState("");
	const [completionDate, setCompletionDate] = useState("");
	const [documentName, setDocumentName] = useState("");
	const [verificationUrl, setVerificationUrl] = useState("");
	const [error, setError] = useState("");
	const [savedNotice, setSavedNotice] = useState("");

	const totalCredits = entries.reduce((sum, item) => sum + item.creditEarned, 0);

	const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const credits = Number(creditEarned);
		if (
			!title.trim() ||
			!platform ||
			!duration ||
			!creditEarned ||
			Number.isNaN(credits) ||
			credits <= 0 ||
			!joiningDate ||
			!completionDate
		) {
			setError("Fill in title, platform, duration, credits, and dates.");
			setSavedNotice("");
			return;
		}

		setEntries((prev) => [
			{
				id: `mooc-${Date.now()}`,
				title: title.trim(),
				session: "2026-27",
				creditEarned: credits,
				platform,
				duration,
				joiningDate,
				completionDate,
				documentName: documentName || "certificate.pdf",
				verificationUrl: verificationUrl.trim(),
			},
			...prev,
		]);
		setTitle("");
		setPlatform("");
		setDuration("");
		setCreditEarned("");
		setJoiningDate("");
		setCompletionDate("");
		setDocumentName("");
		setVerificationUrl("");
		setError("");
		setSavedNotice("MOOC record saved.");
	};

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="MOOCs for Honours"
				description="Submit and track additional MOOCs credits towards Honours degree"
			/>

			<div className="grid gap-4 sm:grid-cols-3">
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Student</CardDescription>
						<CardTitle className="text-sm font-semibold">
							Aarav Sen
						</CardTitle>
						<CardDescription className="text-xs tabular-nums">
							Roll 15242723042 · BCA
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Institute</CardDescription>
						<CardTitle className="text-sm font-semibold">
							Techno India (Hooghly Campus)
						</CardTitle>
						<CardDescription className="text-xs">
							Honours Credit Tracker
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Total Credits Earned</CardDescription>
						<CardTitle className="text-lg tabular-nums">
							{totalCredits} credits
						</CardTitle>
						<CardDescription className="text-xs">
							{entries.length} {entries.length === 1 ? "course" : "courses"}{" "}
							recorded
						</CardDescription>
					</CardHeader>
				</Card>
			</div>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader>
					<CardTitle>MOOCs Entry</CardTitle>
					<CardDescription>
						Add a completed MOOC course with certificate and verification URL
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSave} className="space-y-4" noValidate>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							<div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
								<Label htmlFor="mooc-title">Course title</Label>
								<Input
									id="mooc-title"
									placeholder="e.g. Data Science for Engineers"
									value={title}
									onChange={(e) => {
										setTitle(e.target.value);
										if (error) setError("");
									}}
								/>
							</div>

							<div className="space-y-1.5">
								<Label>Platform</Label>
								<DropdownMenu>
									<DropdownMenuTrigger
										render={
											<Button
												type="button"
												variant="outline"
												className="h-9 w-full justify-between px-3 text-sm font-normal normal-case tracking-normal"
											/>
										}>
										<span
											className={
												platform ? "text-foreground" : "text-muted-foreground"
											}>
											{platform || "Select platform"}
										</span>
										<IconChevronDown
											className="size-4 text-muted-foreground"
											aria-hidden
										/>
									</DropdownMenuTrigger>
									<DropdownMenuContent align="start" className="min-w-48">
										<DropdownMenuRadioGroup
											value={platform}
											onValueChange={(value) => {
												if (typeof value === "string") {
													setPlatform(value);
													if (error) setError("");
												}
											}}>
											{MOOC_PLATFORMS.map((item) => (
												<DropdownMenuRadioItem key={item} value={item}>
													{item}
												</DropdownMenuRadioItem>
											))}
										</DropdownMenuRadioGroup>
									</DropdownMenuContent>
								</DropdownMenu>
							</div>

							<div className="space-y-1.5">
								<Label>Course duration</Label>
								<DropdownMenu>
									<DropdownMenuTrigger
										render={
											<Button
												type="button"
												variant="outline"
												className="h-9 w-full justify-between px-3 text-sm font-normal normal-case tracking-normal"
											/>
										}>
										<span
											className={`truncate ${
												duration ? "text-foreground" : "text-muted-foreground"
											}`}>
											{duration || "Select duration"}
										</span>
										<IconChevronDown
											className="size-4 shrink-0 text-muted-foreground"
											aria-hidden
										/>
									</DropdownMenuTrigger>
									<DropdownMenuContent align="start" className="min-w-60">
										<DropdownMenuRadioGroup
											value={duration}
											onValueChange={(value) => {
												if (typeof value === "string") {
													setDuration(value);
													if (error) setError("");
												}
											}}>
											{MOOC_DURATIONS.map((item) => (
												<DropdownMenuRadioItem key={item} value={item}>
													{item}
												</DropdownMenuRadioItem>
											))}
										</DropdownMenuRadioGroup>
									</DropdownMenuContent>
								</DropdownMenu>
							</div>

							<div className="space-y-1.5">
								<Label htmlFor="mooc-credits">Credit earned</Label>
								<Input
									id="mooc-credits"
									type="number"
									min={1}
									max={10}
									placeholder="e.g. 3"
									value={creditEarned}
									onChange={(e) => {
										setCreditEarned(e.target.value);
										if (error) setError("");
									}}
								/>
							</div>

							<div className="space-y-1.5">
								<Label htmlFor="mooc-start">Date of joining</Label>
								<Input
									id="mooc-start"
									type="date"
									value={joiningDate}
									onChange={(e) => {
										setJoiningDate(e.target.value);
										if (error) setError("");
									}}
								/>
							</div>

							<div className="space-y-1.5">
								<Label htmlFor="mooc-end">Date of completion</Label>
								<Input
									id="mooc-end"
									type="date"
									value={completionDate}
									onChange={(e) => {
										setCompletionDate(e.target.value);
										if (error) setError("");
									}}
								/>
							</div>

							<div className="space-y-1.5">
								<Label htmlFor="mooc-file">
									Document upload (.jpg, .png, .pdf)
								</Label>
								<label
									htmlFor="mooc-file"
									className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
									<IconUpload className="size-4 shrink-0" aria-hidden />
									<span className="truncate">
										{documentName || "Select file"}
									</span>
									<input
										id="mooc-file"
										type="file"
										accept=".jpg,.jpeg,.png,.pdf"
										className="sr-only"
										onChange={(e) => {
											const file = e.target.files?.[0];
											setDocumentName(file ? file.name : "");
										}}
									/>
								</label>
							</div>

							<div className="space-y-1.5 sm:col-span-2">
								<Label htmlFor="mooc-url">Verification URL</Label>
								<Input
									id="mooc-url"
									type="url"
									placeholder="https://..."
									value={verificationUrl}
									onChange={(e) => setVerificationUrl(e.target.value)}
								/>
							</div>
						</div>

						{error && (
							<p role="alert" className="text-xs text-destructive">
								{error}
							</p>
						)}
						{savedNotice && (
							<p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
								{savedNotice}
							</p>
						)}

						<Button type="submit" size="sm">
							Save
						</Button>
					</form>
				</CardContent>
			</Card>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>Student Activity MOOCs</CardTitle>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-4 py-3 font-medium">Title</th>
									<th className="px-4 py-3 font-medium">Session</th>
									<th className="px-4 py-3 text-right font-medium">Credits</th>
									<th className="px-4 py-3 font-medium">Platform</th>
									<th className="px-4 py-3 font-medium">Course Duration</th>
									<th className="px-4 py-3 font-medium">Date of Joining</th>
									<th className="px-4 py-3 font-medium">Date of Completion</th>
									<th className="px-4 py-3 font-medium">Uploaded link</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{entries.length === 0 ? (
									<tr>
										<td
											colSpan={8}
											className="px-4 py-6 text-center text-muted-foreground">
											No records found
										</td>
									</tr>
								) : (
									entries.map((entry) => (
										<tr key={entry.id}>
											<td className="px-4 py-3 font-medium">{entry.title}</td>
											<td className="px-4 py-3 tabular-nums">
												{entry.session}
											</td>
											<td className="px-4 py-3 text-right tabular-nums">
												{entry.creditEarned}
											</td>
											<td className="px-4 py-3">{entry.platform}</td>
											<td className="px-4 py-3 text-muted-foreground">
												{entry.duration}
											</td>
											<td className="px-4 py-3 tabular-nums">
												{entry.joiningDate}
											</td>
											<td className="px-4 py-3 tabular-nums">
												{entry.completionDate}
											</td>
											<td className="px-4 py-3">
												{entry.verificationUrl ? (
													<a
														href={entry.verificationUrl}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
														<span>{entry.documentName}</span>
														<IconExternalLink className="size-3.5" aria-hidden />
													</a>
												) : (
													<span className="text-muted-foreground">
														{entry.documentName}
													</span>
												)}
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</CardContent>
			</Card>
		</div>
	);
}

const MENTOR_PHASES = [
	"Odd Sem Phase - 1",
	"Odd Sem Phase - 2",
	"Even Sem Phase - 1",
	"Even Sem Phase - 2",
] as const;

type MentorPhase = (typeof MENTOR_PHASES)[number];

interface MentorSessionRow {
	sNo: number;
	session: string;
	availablePhases: MentorPhase[];
}

const ADMITTED_MENTOR_SESSIONS: MentorSessionRow[] = [
	{ sNo: 1, session: "2023-24", availablePhases: [...MENTOR_PHASES] },
	{ sNo: 2, session: "2024-25", availablePhases: [...MENTOR_PHASES] },
	{ sNo: 3, session: "2025-26", availablePhases: [...MENTOR_PHASES] },
	{
		sNo: 4,
		session: "2026-27",
		availablePhases: ["Odd Sem Phase - 1", "Odd Sem Phase - 2"],
	},
];

export function MentorPage() {
	const [selectedRecord, setSelectedRecord] = useState<{
		session: string;
		phase: MentorPhase;
	} | null>(null);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Mentor"
				description="Assigned faculty mentor and mentoring records for admitted sessions (2023-24 to 2026-27)"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader>
					<CardTitle>Assigned Faculty Mentor</CardTitle>
					<CardDescription>Department of Computer Application</CardDescription>
				</CardHeader>
				<CardContent className="grid gap-3 text-sm sm:grid-cols-3">
					<div>
						<p className="text-xs text-muted-foreground">Mentor name</p>
						<p className="font-medium">Prof. S. Chatterjee</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Designation</p>
						<p className="font-medium">Assistant Professor</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Last review</p>
						<p className="font-medium">02 Nov 2026</p>
					</div>
				</CardContent>
			</Card>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>Student Mentoring Details</CardTitle>
					<CardDescription>
						Showing academic sessions since admission (2023-24)
					</CardDescription>
				</CardHeader>
				<Separator />
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-4 py-3 font-medium">SNo</th>
									<th className="px-4 py-3 font-medium">Session</th>
									{MENTOR_PHASES.map((phase) => (
										<th key={phase} className="px-4 py-3 font-medium">
											{phase}
										</th>
									))}
								</tr>
							</thead>
							<tbody className="divide-y">
								{ADMITTED_MENTOR_SESSIONS.map((row) => (
									<tr key={row.session}>
										<td className="px-4 py-3 text-muted-foreground tabular-nums">
											{row.sNo}
										</td>
										<td className="px-4 py-3 font-medium tabular-nums">
											{row.session}
										</td>
										{MENTOR_PHASES.map((phase) => {
											const isAvailable = row.availablePhases.includes(phase);
											return (
												<td key={phase} className="px-4 py-3">
													{isAvailable ? (
														<Button
															variant="outline"
															size="xs"
															onClick={() =>
																setSelectedRecord({
																	session: row.session,
																	phase,
																})
															}>
															View
														</Button>
													) : (
														<span className="text-xs text-muted-foreground">
															—
														</span>
													)}
												</td>
											);
										})}
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
					<div className="hidden justify-between px-5 pt-12 pb-6 text-xs font-semibold text-black print:flex">
						<span>Signature of Student</span>
						<span>Signature of HoD</span>
						<span>Signature of SPOC With Official Seal</span>
					</div>
				</CardContent>
			</Card>

			<Dialog
				open={selectedRecord !== null}
				onOpenChange={(open) => {
					if (!open) setSelectedRecord(null);
				}}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>
							Mentoring Record — {selectedRecord?.session}
						</DialogTitle>
						<DialogDescription>{selectedRecord?.phase}</DialogDescription>
					</DialogHeader>
					<div className="space-y-3 text-sm">
						<div className="flex justify-between border-b pb-2">
							<span className="text-muted-foreground">Mentor</span>
							<span className="font-medium">Prof. S. Chatterjee</span>
						</div>
						<div className="flex justify-between border-b pb-2">
							<span className="text-muted-foreground">Status</span>
							<StatusPill tone="success">Completed</StatusPill>
						</div>
						<div>
							<p className="text-xs text-muted-foreground">Remarks</p>
							<p className="mt-1">
								Regular attendance and academic progress reviewed for{" "}
								{selectedRecord?.session} ({selectedRecord?.phase}).
							</p>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}

export function OpenOnlineExamPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Open online exam"
				description="Launch proctored CA / online examination platform"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardHeader className="flex flex-row items-center justify-between gap-4">
					<div>
						<CardTitle>Online Examination</CardTitle>
						<CardDescription>
							Ensure camera, microphone, and stable internet before starting
						</CardDescription>
					</div>
					<StatusPill tone="success">System ready</StatusPill>
				</CardHeader>
				<CardContent className="space-y-4 text-sm">
					<p className="text-muted-foreground">
						No live online assessment is scheduled right now. When an exam slot
						opens, use the button below to launch the exam window.
					</p>
					<Button
						size="sm"
						render={
							<a
								href="https://makaut1.ucanapply.com/smartexam/public/"
								target="_blank"
								rel="noopener noreferrer"
							/>
						}>
						<span>Launch exam</span>
						<IconExternalLink className="size-3.5" aria-hidden />
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
