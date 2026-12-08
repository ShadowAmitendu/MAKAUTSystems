import { useState } from "react";
import {
	IconAlertTriangle,
	IconArrowRight,
	IconChevronDown,
	IconCreditCard,
	IconDownload,
	IconEye,
	IconFilePencil,
	IconId,
	IconPhoto,
	IconPrinter,
	IconRefresh,
	IconSearch,
	IconShieldLock,
	IconUpload,
	IconUser,
} from "@tabler/icons-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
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
	DialogFooter,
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
import {
	setStoredStudentAvatar,
	useStudentAvatar,
} from "@/lib/student-avatar";
import { usePersistedState } from "@/lib/persisted-state";
import { StatusPill, SubpageHeader } from "./shared";

interface SubmittedApplication {
	id: string;
	examType: string;
	course: string;
	semester: string;
	status: "Pending payment" | "Completed";
	submittedDate: string;
	fee: string;
}

const SUBMITTED_APPLICATIONS: SubmittedApplication[] = [
	{
		id: "MAK-2026-7-427018",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "7th Semester",
		status: "Pending payment",
		submittedDate: "14 Aug 2026",
		fee: "₹1,200.00",
	},
	{
		id: "MAK-2026-6-427018",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "6th Semester",
		status: "Completed",
		submittedDate: "18 Feb 2026",
		fee: "₹1,200.00",
	},
	{
		id: "MAK-2025-5-427018",
		examType: "Regular",
		course: "Bachelor of Computer Application (427)",
		semester: "5th Semester",
		status: "Completed",
		submittedDate: "12 Aug 2025",
		fee: "₹1,200.00",
	},
];

const ENROLLED_SUBJECTS = [
	{ code: "BCA-701", name: "Cloud Computing & Virtualization", credits: 4 },
	{ code: "BCA-702", name: "Information & Network Security", credits: 4 },
	{ code: "BCA-703", name: "Machine Learning Fundamentals", credits: 4 },
	{ code: "BCA-791", name: "Major Project (Phase I)", credits: 6 },
	{ code: "BCA-792", name: "Comprehensive Viva Voce", credits: 2 },
];

export function FormPreviewPage({
	onGoToPayment,
}: {
	onGoToPayment: () => void;
}) {
	const [previewApp, setPreviewApp] = useState<SubmittedApplication | null>(
		null,
	);
	const [acceptApp, setAcceptApp] = useState<SubmittedApplication | null>(null);
	const [acceptedTerms, setAcceptedTerms] = useState(false);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Form preview"
				description="Submitted application(s) details for print and payment"
			/>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle>Submitted Application(s) Details</CardTitle>
					<CardDescription>
						List of Complete Application(s) is given below :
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
									<th className="px-5 py-3 font-medium">Status</th>
									<th className="px-5 py-3 text-right font-medium">Action</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{SUBMITTED_APPLICATIONS.map((app) => (
									<tr key={app.id}>
										<td className="px-5 py-3 font-medium">{app.examType}</td>
										<td className="px-5 py-3">{app.course}</td>
										<td className="px-5 py-3">{app.semester}</td>
										<td className="px-5 py-3">
											<StatusPill
												tone={
													app.status === "Completed" ? "success" : "warning"
												}>
												{app.status}
											</StatusPill>
										</td>
										<td className="px-5 py-3 text-right">
											<div className="inline-flex items-center justify-end gap-2">
												<Button
													variant="outline"
													size="xs"
													onClick={() => setPreviewApp(app)}>
													<IconPrinter className="size-3.5" aria-hidden />
													<span>Print</span>
												</Button>
												{app.status === "Pending payment" && (
													<Button
														size="xs"
														onClick={() => {
															setAcceptedTerms(false);
															setAcceptApp(app);
														}}>
														<IconCreditCard className="size-3.5" aria-hidden />
														<span>Accept &amp; Pay</span>
													</Button>
												)}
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

			<Dialog
				open={previewApp !== null}
				onOpenChange={(open) => {
					if (!open) setPreviewApp(null);
				}}>
				<DialogContent className="sm:max-w-xl">
					<DialogHeader>
						<DialogTitle>
							{previewApp?.examType} Application — {previewApp?.semester}
						</DialogTitle>
						<DialogDescription>
							Form No. {previewApp?.id} · Submitted {previewApp?.submittedDate}
						</DialogDescription>
					</DialogHeader>
					<div className="space-y-4 text-sm">
						<div className="grid gap-3 rounded-md border p-3 sm:grid-cols-2">
							<div>
								<p className="text-xs text-muted-foreground">Student name</p>
								<p className="font-medium">Aarav Sen</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground">Roll number</p>
								<p className="font-medium tabular-nums">15242723042</p>
							</div>
							<div className="sm:col-span-2">
								<p className="text-xs text-muted-foreground">Course</p>
								<p className="font-medium">{previewApp?.course}</p>
							</div>
						</div>
						<ScrollArea className="w-full rounded-md border">
							<table className="w-full text-left text-xs">
								<thead className="border-b bg-muted/40 uppercase text-muted-foreground">
									<tr>
										<th className="px-3 py-2 font-medium">Code</th>
										<th className="px-3 py-2 font-medium">Subject</th>
										<th className="px-3 py-2 text-right font-medium">Credits</th>
									</tr>
								</thead>
								<tbody className="divide-y">
									{ENROLLED_SUBJECTS.map((sub) => (
										<tr key={sub.code}>
											<td className="px-3 py-2 font-medium tabular-nums">
												{sub.code}
											</td>
											<td className="px-3 py-2">{sub.name}</td>
											<td className="px-3 py-2 text-right tabular-nums">
												{sub.credits}
											</td>
										</tr>
									))}
								</tbody>
							</table>
							<ScrollBar orientation="horizontal" />
						</ScrollArea>
					</div>
					<DialogFooter>
						<Button
							variant="outline"
							size="sm"
							onClick={() => window.print()}>
							<IconPrinter className="size-3.5" aria-hidden />
							<span>Print form</span>
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<Dialog
				open={acceptApp !== null}
				onOpenChange={(open) => {
					if (!open) setAcceptApp(null);
				}}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Confirm &amp; proceed to payment</DialogTitle>
						<DialogDescription>
							{acceptApp?.examType} Examination · {acceptApp?.semester} (
							{acceptApp?.fee})
						</DialogDescription>
					</DialogHeader>
					<label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground select-none hover:text-foreground">
						<input
							type="checkbox"
							checked={acceptedTerms}
							onChange={(e) => setAcceptedTerms(e.target.checked)}
							className="mt-0.5 size-4 shrink-0 cursor-pointer rounded-sm border border-input bg-transparent accent-primary"
						/>
						<span>
							I verify that all application details and enrolled papers are
							correct and accept the examination fee terms.
						</span>
					</label>
					<DialogFooter>
						<Button
							size="sm"
							disabled={!acceptedTerms}
							onClick={() => {
								setAcceptApp(null);
								onGoToPayment();
							}}>
							<IconCreditCard className="size-3.5" aria-hidden />
							<span>Go for payment</span>
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

interface ChangeRequestOption {
	id: string;
	title: string;
	feeLabel: string;
	hasFee: boolean;
	summary: string;
	eligibility: string;
	fieldLabel: string;
	fieldPlaceholder: string;
	needsProof: boolean;
}

interface SubmittedChangeRequest {
	id: string;
	type: string;
	requestedValue: string;
	fee: string;
	submittedAt: string;
	status: "Under review";
}

const CHANGE_REQUEST_OPTIONS: ChangeRequestOption[] = [
	{
		id: "name",
		title: "Name Change",
		feeLabel: "No fee",
		hasFee: false,
		summary: "Correct spelling or update your name in university records.",
		eligibility: "Requires active student profile and government ID proof.",
		fieldLabel: "Corrected full name",
		fieldPlaceholder: "Enter full name as per ID proof",
		needsProof: true,
	},
	{
		id: "course",
		title: "Course Change",
		feeLabel: "₹500",
		hasFee: true,
		summary: "Request a programme or course transfer under university rules.",
		eligibility: "Checked against your current active enrollment.",
		fieldLabel: "Target course / programme",
		fieldPlaceholder: "e.g. B.Sc. in Computer Science",
		needsProof: false,
	},
	{
		id: "college",
		title: "College Change",
		feeLabel: "₹1,000",
		hasFee: true,
		summary: "Transfer enrollment to another affiliated MAKAUT college.",
		eligibility: "Target college must have your course active.",
		fieldLabel: "Target college name & code",
		fieldPlaceholder: "Enter affiliated college name",
		needsProof: false,
	},
	{
		id: "category",
		title: "Category Change",
		feeLabel: "No fee",
		hasFee: false,
		summary: "Update your reserved / student category on record.",
		eligibility: "Valid caste or category certificate is required.",
		fieldLabel: "Requested category",
		fieldPlaceholder: "e.g. General / SC / ST / OBC-A / OBC-B",
		needsProof: true,
	},
	{
		id: "pwd",
		title: "PWD Change",
		feeLabel: "No fee",
		hasFee: false,
		summary: "Update Persons with Disability (PWD) status and details.",
		eligibility: "Requires active student record and medical certificate.",
		fieldLabel: "PWD status / percentage",
		fieldPlaceholder: "Describe PWD status update",
		needsProof: true,
	},
	{
		id: "dob",
		title: "Date of Birth Change",
		feeLabel: "No fee",
		hasFee: false,
		summary: "Correct your date of birth in university records.",
		eligibility: "Supporting birth certificate or Class X admit card required.",
		fieldLabel: "Corrected date of birth",
		fieldPlaceholder: "DD/MM/YYYY",
		needsProof: true,
	},
];

export function ChangeRequestsPage() {
	const [selectedOption, setSelectedOption] =
		useState<ChangeRequestOption | null>(null);
	const [requestedValue, setRequestedValue] = useState("");
	const [reason, setReason] = useState("");
	const [proofFile, setProofFile] = useState("");
	const [formError, setFormError] = useState("");
	const [requests, setRequests] = useState<SubmittedChangeRequest[]>([]);

	const openOption = (opt: ChangeRequestOption) => {
		setSelectedOption(opt);
		setRequestedValue("");
		setReason("");
		setProofFile("");
		setFormError("");
	};

	const handleSubmitRequest = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!selectedOption) return;
		if (!requestedValue.trim() || !reason.trim()) {
			setFormError("Provide the requested change and a brief reason.");
			return;
		}
		if (selectedOption.needsProof && !proofFile) {
			setFormError("Attach a supporting document for verification.");
			return;
		}

		setRequests((prev) => [
			{
				id: `CR-${String(prev.length + 1).padStart(3, "0")}`,
				type: selectedOption.title,
				requestedValue: requestedValue.trim(),
				fee: selectedOption.feeLabel,
				submittedAt: "Today",
				status: "Under review",
			},
			...prev,
		]);
		setSelectedOption(null);
	};

	return (
		<div className="space-y-6">
			<SubpageHeader
				title="Change requests"
				description="Update personal or academic records — eligibility is verified per request"
			/>

			<section aria-label="Available change requests" className="space-y-3">
				<h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
					Start a new request
				</h2>
				<div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{CHANGE_REQUEST_OPTIONS.map((opt) => (
						<Card
							key={opt.id}
							size="sm"
							className="h-full justify-between gap-3 transition-colors hover:ring-primary/40 [--card-spacing:--spacing(4)]">
							<CardHeader>
								<div className="flex items-start justify-between gap-2">
									<CardTitle className="text-sm font-semibold">
										{opt.title}
									</CardTitle>
									<StatusPill tone={opt.hasFee ? "warning" : "success"}>
										{opt.feeLabel}
									</StatusPill>
								</div>
								<CardDescription className="text-xs leading-relaxed">
									{opt.summary}
								</CardDescription>
							</CardHeader>
							<CardContent className="flex flex-1 flex-col justify-between gap-3 pt-0">
								<p className="text-xs text-muted-foreground">
									{opt.eligibility}
								</p>
								<Button
									variant="outline"
									size="xs"
									className="w-fit"
									onClick={() => openOption(opt)}>
									<span>Apply</span>
									<IconArrowRight className="size-3.5" aria-hidden />
								</Button>
							</CardContent>
						</Card>
					))}
				</div>
			</section>

			<section aria-label="Submitted requests" className="space-y-3">
				<h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
					Your requests
				</h2>
				<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
					{requests.length === 0 ? (
						<CardContent className="flex flex-col items-center justify-center gap-2 py-10 text-center">
							<IconFilePencil
								className="size-6 text-muted-foreground/60"
								aria-hidden
							/>
							<p className="text-sm text-muted-foreground">
								You have not submitted any change requests yet.
							</p>
						</CardContent>
					) : (
						<CardContent className="px-0">
							<ScrollArea className="w-full">
								<table className="w-full text-left text-sm">
									<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
										<tr>
											<th className="px-5 py-3 font-medium">Request ID</th>
											<th className="px-5 py-3 font-medium">Type</th>
											<th className="px-5 py-3 font-medium">
												Requested Change
											</th>
											<th className="px-5 py-3 font-medium">Fee</th>
											<th className="px-5 py-3 font-medium">Submitted</th>
											<th className="px-5 py-3 font-medium">Status</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{requests.map((req) => (
											<tr key={req.id}>
												<td className="px-5 py-3 font-medium tabular-nums">
													{req.id}
												</td>
												<td className="px-5 py-3 font-medium">{req.type}</td>
												<td className="px-5 py-3">{req.requestedValue}</td>
												<td className="px-5 py-3 tabular-nums">{req.fee}</td>
												<td className="px-5 py-3 text-muted-foreground">
													{req.submittedAt}
												</td>
												<td className="px-5 py-3">
													<StatusPill tone="warning">{req.status}</StatusPill>
												</td>
											</tr>
										))}
									</tbody>
								</table>
								<ScrollBar orientation="horizontal" />
							</ScrollArea>
						</CardContent>
					)}
				</Card>
			</section>

			<Dialog
				open={selectedOption !== null}
				onOpenChange={(open) => {
					if (!open) setSelectedOption(null);
				}}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>{selectedOption?.title}</DialogTitle>
						<DialogDescription>
							Fee: {selectedOption?.feeLabel} · {selectedOption?.eligibility}
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleSubmitRequest} className="space-y-3" noValidate>
						<div className="space-y-1.5">
							<Label htmlFor="cr-value">{selectedOption?.fieldLabel}</Label>
							<Input
								id="cr-value"
								placeholder={selectedOption?.fieldPlaceholder}
								value={requestedValue}
								onChange={(e) => {
									setRequestedValue(e.target.value);
									if (formError) setFormError("");
								}}
							/>
						</div>
						<div className="space-y-1.5">
							<Label htmlFor="cr-reason">Reason</Label>
							<Input
								id="cr-reason"
								placeholder="Explain why this change is needed"
								value={reason}
								onChange={(e) => {
									setReason(e.target.value);
									if (formError) setFormError("");
								}}
							/>
						</div>
						{selectedOption?.needsProof && (
							<div className="space-y-1.5">
								<Label htmlFor="cr-proof">
									Supporting document (.pdf, .jpg, .png)
								</Label>
								<label
									htmlFor="cr-proof"
									className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
									<IconUpload className="size-4 shrink-0" aria-hidden />
									<span className="truncate">
										{proofFile || "Select supporting document"}
									</span>
									<input
										id="cr-proof"
										type="file"
										accept=".pdf,.jpg,.jpeg,.png"
										className="sr-only"
										onChange={(e) => {
											const file = e.target.files?.[0];
											setProofFile(file ? file.name : "");
											if (formError) setFormError("");
										}}
									/>
								</label>
							</div>
						)}
						{formError && (
							<p role="alert" className="text-xs text-destructive">
								{formError}
							</p>
						)}
						<DialogFooter>
							<Button type="submit" size="sm">
								Submit request
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}

type ResultCategory = "Main" | "Revaluation";
type ResultOutcome = "Pass" | "Fail";

interface PublishedResultRow {
	id: string;
	category: ResultCategory;
	examTitle: string;
	sessionText: string;
	semester: string;
	semesterOrder: number;
	semCode: string;
	result: ResultOutcome;
	published: string;
	sgpa: string;
}

const PUBLISHED_RESULTS: PublishedResultRow[] = [
	{
		id: "main-1",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jan 2024",
		semester: "Semester 1",
		semesterOrder: 1,
		semCode: "SM01",
		result: "Pass",
		published: "15 Apr 2024",
		sgpa: "8.18",
	},
	{
		id: "main-2",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jul 2024",
		semester: "Semester 2",
		semesterOrder: 2,
		semCode: "SM02",
		result: "Fail",
		published: "16 Jul 2024",
		sgpa: "6.40",
	},
	{
		id: "main-3",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jan – Feb 2025",
		semester: "Semester 3",
		semesterOrder: 3,
		semCode: "SM03",
		result: "Pass",
		published: "10 Feb 2025",
		sgpa: "8.32",
	},
	{
		id: "main-4",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jun – Jul 2025",
		semester: "Semester 4",
		semesterOrder: 4,
		semCode: "SM04",
		result: "Pass",
		published: "04 Jul 2025",
		sgpa: "8.50",
	},
	{
		id: "main-5",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Dec 2025 – Feb 2026",
		semester: "Semester 5",
		semesterOrder: 5,
		semCode: "SM05",
		result: "Pass",
		published: "05 Jan 2026",
		sgpa: "8.45",
	},
	{
		id: "main-6",
		category: "Main",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jan – Mar 2026",
		semester: "Semester 6",
		semesterOrder: 6,
		semCode: "SM06",
		result: "Pass",
		published: "31 Jul 2026",
		sgpa: "8.72",
	},
	{
		id: "reval-2",
		category: "Revaluation",
		examTitle: "Bachelor of Computer Application",
		sessionText: "Jul 2024",
		semester: "Semester 2",
		semesterOrder: 2,
		semCode: "SM02-REVAL",
		result: "Pass",
		published: "27 Aug 2024",
		sgpa: "7.85",
	},
];

function escapePdfText(text: string): string {
	return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function downloadGradeCardPdf(row: PublishedResultRow) {
	const lines = [
		"MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL",
		"PROVISIONAL GRADE CARD",
		`Examination: ${row.examTitle}`,
		`Exam Type: ${row.category} (${row.sessionText})`,
		`Candidate Name: AARAV SEN`,
		`Roll Number: 15242723042`,
		`Semester: ${row.semester}`,
		`Result: ${row.result}    SGPA: ${row.sgpa}`,
		`Published Date: ${row.published}`,
	];

	const streamCommands = [
		"BT",
		"/F1 12 Tf",
		"50 760 Td",
		`(${escapePdfText(lines[0])}) Tj`,
		"0 -22 Td",
		"/F1 11 Tf",
		`(${escapePdfText(lines[1])}) Tj`,
		"0 -28 Td",
		"/F1 10 Tf",
		...lines
			.slice(2)
			.flatMap((line) => [`(${escapePdfText(line)}) Tj`, "0 -18 Td"]),
		"ET",
	].join("\n");

	const objects = [
		"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
		"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
		"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
		`4 0 obj\n<< /Length ${streamCommands.length} >>\nstream\n${streamCommands}\nendstream\nendobj\n`,
		"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
	];

	let pdf = "%PDF-1.4\n";
	const offsets = [0];
	for (const obj of objects) {
		offsets.push(pdf.length);
		pdf += obj;
	}
	const xrefStart = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
	for (let i = 1; i <= objects.length; i++) {
		pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
	}
	pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

	const blob = new Blob([pdf], { type: "application/pdf" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `Grade-Card-15242723042-${row.semCode}.pdf`;
	link.click();
	URL.revokeObjectURL(url);
}

export function ResultsPage() {
	const [typeFilter, setTypeFilter] = usePersistedState<"All" | ResultCategory>(
		"results:type",
		"All",
	);
	const [semesterFilter, setSemesterFilter] = usePersistedState<string>(
		"results:semester",
		"All",
	);
	const [outcomeFilter, setOutcomeFilter] = usePersistedState<
		"All" | ResultOutcome
	>("results:outcome", "All");
	const [query, setQuery] = usePersistedState("results:query", "");
	const [previewRow, setPreviewRow] = useState<PublishedResultRow | null>(null);

	const semesterOptions = [
		"All",
		...Array.from(
			new Set(
				[...PUBLISHED_RESULTS]
					.sort((a, b) => a.semesterOrder - b.semesterOrder)
					.map((r) => r.semester),
			),
		),
	];

	const normalizedQuery = query.trim().toLowerCase();
	const filtered = PUBLISHED_RESULTS.filter((row) => {
		if (typeFilter !== "All" && row.category !== typeFilter) return false;
		if (semesterFilter !== "All" && row.semester !== semesterFilter)
			return false;
		if (outcomeFilter !== "All" && row.result !== outcomeFilter) return false;
		if (
			normalizedQuery &&
			!`${row.examTitle} ${row.sessionText} ${row.semester} ${row.category}`
				.toLowerCase()
				.includes(normalizedQuery)
		) {
			return false;
		}
		return true;
	}).sort((a, b) => b.semesterOrder - a.semesterOrder);

	const hasActiveFilters =
		typeFilter !== "All" ||
		semesterFilter !== "All" ||
		outcomeFilter !== "All" ||
		query.trim() !== "";

	return (
		<div className="space-y-6">
			<SubpageHeader
				title="Results"
				description="Published semester results, SGPA progression, and downloadable PDF grade cards"
			/>

			<div className="grid gap-4 sm:grid-cols-3">
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Cumulative CGPA</CardDescription>
						<CardTitle className="text-2xl font-semibold tabular-nums">
							8.34
						</CardTitle>
						<CardDescription className="text-xs">
							Across 6 published semesters
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Latest SGPA</CardDescription>
						<CardTitle className="text-2xl font-semibold tabular-nums">
							8.72
						</CardTitle>
						<CardDescription className="text-xs">
							Semester 6 · Pass
						</CardDescription>
					</CardHeader>
				</Card>
				<Card size="sm" className="[--card-spacing:--spacing(4)]">
					<CardHeader>
						<CardDescription>Academic Standing</CardDescription>
						<div>
							<StatusPill tone="success">All Cleared</StatusPill>
						</div>
						<CardDescription className="text-xs tabular-nums">
							{PUBLISHED_RESULTS.length} grade cards available
						</CardDescription>
					</CardHeader>
				</Card>
			</div>

			<div className="flex flex-col gap-3 rounded-lg border bg-card p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
				<div className="relative min-w-52 flex-1">
					<IconSearch
						className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden
					/>
					<Input
						type="search"
						placeholder="Search semester, exam, or session…"
						className="h-8 ps-8 text-xs sm:text-sm"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<DropdownMenu>
						<DropdownMenuTrigger
							render={
								<Button
									variant="outline"
									size="sm"
									className="justify-between gap-2 normal-case tracking-normal font-normal"
								/>
							}>
							<span>{typeFilter === "All" ? "All types" : typeFilter}</span>
							<IconChevronDown
								className="size-3.5 text-muted-foreground"
								aria-hidden
							/>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="min-w-40">
							<DropdownMenuRadioGroup
								value={typeFilter}
								onValueChange={(value) => {
									if (
										value === "All" ||
										value === "Main" ||
										value === "Revaluation"
									) {
										setTypeFilter(value);
									}
								}}>
								<DropdownMenuRadioItem value="All">
									All types
								</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Main">Main</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Revaluation">
									Revaluation
								</DropdownMenuRadioItem>
							</DropdownMenuRadioGroup>
						</DropdownMenuContent>
					</DropdownMenu>

					<DropdownMenu>
						<DropdownMenuTrigger
							render={
								<Button
									variant="outline"
									size="sm"
									className="justify-between gap-2 normal-case tracking-normal font-normal"
								/>
							}>
							<span>
								{semesterFilter === "All" ? "All semesters" : semesterFilter}
							</span>
							<IconChevronDown
								className="size-3.5 text-muted-foreground"
								aria-hidden
							/>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="min-w-44">
							<DropdownMenuRadioGroup
								value={semesterFilter}
								onValueChange={(value) => {
									if (typeof value === "string") setSemesterFilter(value);
								}}>
								{semesterOptions.map((sem) => (
									<DropdownMenuRadioItem key={sem} value={sem}>
										{sem === "All" ? "All semesters" : sem}
									</DropdownMenuRadioItem>
								))}
							</DropdownMenuRadioGroup>
						</DropdownMenuContent>
					</DropdownMenu>

					<DropdownMenu>
						<DropdownMenuTrigger
							render={
								<Button
									variant="outline"
									size="sm"
									className="justify-between gap-2 normal-case tracking-normal font-normal"
								/>
							}>
							<span>
								{outcomeFilter === "All" ? "All outcomes" : outcomeFilter}
							</span>
							<IconChevronDown
								className="size-3.5 text-muted-foreground"
								aria-hidden
							/>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="min-w-36">
							<DropdownMenuRadioGroup
								value={outcomeFilter}
								onValueChange={(value) => {
									if (value === "All" || value === "Pass" || value === "Fail") {
										setOutcomeFilter(value);
									}
								}}>
								<DropdownMenuRadioItem value="All">
									All outcomes
								</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Pass">Pass</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Fail">Fail</DropdownMenuRadioItem>
							</DropdownMenuRadioGroup>
						</DropdownMenuContent>
					</DropdownMenu>

					{hasActiveFilters && (
						<Button
							variant="ghost"
							size="sm"
							onClick={() => {
								setTypeFilter("All");
								setSemesterFilter("All");
								setOutcomeFilter("All");
								setQuery("");
							}}>
							Reset
						</Button>
					)}
				</div>
			</div>

			{filtered.length === 0 ? (
				<Card
					size="sm"
					aria-live="polite"
					className="[--card-spacing:--spacing(5)]">
					<CardContent className="space-y-3 py-10 text-center">
						<p className="text-sm text-muted-foreground">
							No results match the selected filters.
						</p>
						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								setTypeFilter("All");
								setSemesterFilter("All");
								setOutcomeFilter("All");
								setQuery("");
							}}>
							Reset filters
						</Button>
					</CardContent>
				</Card>
			) : (
				<div className="grid gap-4 md:grid-cols-2">
					{filtered.map((row) => {
						const sgpaNum = Number.parseFloat(row.sgpa);
						const sgpaPct = Number.isFinite(sgpaNum)
							? Math.min(100, Math.max(0, (sgpaNum / 10) * 100))
							: 0;

						return (
							<Card
								key={row.id}
								size="sm"
								className="flex flex-col justify-between gap-4 [--card-spacing:--spacing(5)]">
								<CardHeader className="gap-2">
									<div className="flex flex-wrap items-start justify-between gap-2">
										<div className="space-y-1">
											<div className="flex flex-wrap items-center gap-2">
												<CardTitle className="text-base font-semibold">
													{row.semester}
												</CardTitle>
												<Badge variant="outline" className="text-[11px]">
													{row.category}
												</Badge>
											</div>
											<CardDescription className="text-xs">
												{row.sessionText}
											</CardDescription>
										</div>
										<StatusPill
											tone={row.result === "Pass" ? "success" : "warning"}>
											{row.result}
										</StatusPill>
									</div>
								</CardHeader>

								<CardContent className="space-y-4">
									<div className="space-y-2 rounded-md bg-muted/40 p-3">
										<div className="flex items-baseline justify-between gap-2">
											<span className="text-xs font-medium text-muted-foreground">
												SGPA
											</span>
											<span className="text-lg font-semibold tabular-nums">
												{row.sgpa}{" "}
												<span className="text-xs font-normal text-muted-foreground">
													/ 10.00
												</span>
											</span>
										</div>
										<div
											role="progressbar"
											aria-label={`${row.semester} SGPA`}
											aria-valuenow={Number.isFinite(sgpaNum) ? sgpaNum : 0}
											aria-valuemin={0}
											aria-valuemax={10}
											className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
											<div
												className="h-full rounded-full bg-primary transition-all"
												style={{ width: `${sgpaPct}%` }}
											/>
										</div>
									</div>

									<div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
										<span className="tabular-nums">
											Published {row.published}
										</span>
										<div className="flex items-center gap-2">
											<Button
												variant="ghost"
												size="xs"
												onClick={() => setPreviewRow(row)}>
												<IconEye className="size-3.5" aria-hidden />
												<span>View</span>
											</Button>
											<Button
												variant="outline"
												size="xs"
												onClick={() => downloadGradeCardPdf(row)}>
												<IconDownload className="size-3.5" aria-hidden />
												<span>PDF</span>
											</Button>
										</div>
									</div>
								</CardContent>
							</Card>
						);
					})}
				</div>
			)}

			<Dialog
				open={previewRow !== null}
				onOpenChange={(open) => {
					if (!open) setPreviewRow(null);
				}}>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>
							{previewRow?.semester} — {previewRow?.category}
						</DialogTitle>
						<DialogDescription>
							{previewRow?.examTitle} · Published {previewRow?.published}
						</DialogDescription>
					</DialogHeader>
					<div className="space-y-4 text-sm">
						<div className="grid grid-cols-3 gap-3 rounded-md border p-3">
							<div>
								<p className="text-xs text-muted-foreground">Roll No.</p>
								<p className="font-medium tabular-nums">15242723042</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground">SGPA</p>
								<p className="font-semibold tabular-nums">{previewRow?.sgpa}</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground">Result</p>
								<StatusPill
									tone={previewRow?.result === "Pass" ? "success" : "warning"}>
									{previewRow?.result}
								</StatusPill>
							</div>
						</div>
						<p className="text-xs text-muted-foreground">
							Download the official provisional Grade Card PDF for the complete
							subject-wise credit and grade statement.
						</p>
					</div>
					<DialogFooter>
						<Button
							size="sm"
							onClick={() => {
								if (previewRow) downloadGradeCardPdf(previewRow);
							}}>
							<IconDownload className="size-3.5" aria-hidden />
							<span>Download Grade Card PDF</span>
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

export function MakePaymentPage() {
	const [refreshedAt, setRefreshedAt] = useState<string | null>(null);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Select application(s) for payment"
				description="The forms you have successfully submitted are listed below. These forms are now available for fee payment."
			/>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardContent className="grid gap-4 py-4 text-sm sm:grid-cols-3">
					<div>
						<p className="text-xs text-muted-foreground">Applicant name</p>
						<p className="mt-0.5 font-semibold">AARAV SEN</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Email ID</p>
						<p className="mt-0.5 font-medium">
							aarav.sen.demo@example.com
						</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Mobile number</p>
						<p className="mt-0.5 font-medium tabular-nums">9830042150</p>
					</div>
				</CardContent>
				<Separator />
				<CardContent className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-2.5 text-sm">
						<span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-700 tabular-nums dark:bg-emerald-400/15 dark:text-emerald-300">
							0
						</span>
						<span className="text-muted-foreground">
							No form is currently available for payment.
						</span>
					</div>
					<div className="flex flex-wrap items-center gap-3">
						<span className="text-xs text-muted-foreground">
							Review the form details, then choose a payment gateway to proceed.
						</span>
						<Button
							variant="outline"
							size="sm"
							onClick={() =>
								setRefreshedAt(
									new Date().toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit",
									}),
								)
							}>
							<IconRefresh className="size-3.5" aria-hidden />
							<span>Refresh previous payment</span>
						</Button>
					</div>
				</CardContent>
			</Card>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardContent className="py-10 text-center">
					<p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
						No form available for payment at the moment.
					</p>
					{refreshedAt && (
						<p className="mt-1 text-xs text-muted-foreground">
							Last checked at {refreshedAt}.
						</p>
					)}
				</CardContent>
			</Card>
		</div>
	);
}

interface TransactionRecord {
	name: string;
	orderId: string;
	date: string;
	mode: string;
	status: "Pending" | "Completed";
	usedFor: string;
	gateway: string;
	amount: string;
	lastStatus: string;
}

const TRANSACTIONS: TransactionRecord[] = [
	{
		name: "—",
		orderId: "6a34eae020cc3",
		date: "19-06-2026 12:38:18pm",
		mode: "ONLINE",
		status: "Pending",
		usedFor: "—",
		gateway: "SBI",
		amount: "Rs. NA",
		lastStatus: "No records found",
	},
	{
		name: "—",
		orderId: "6a34eb83ec068",
		date: "19-06-2026 12:41:02pm",
		mode: "ONLINE",
		status: "Completed",
		usedFor: "Regular Examination Form (6th Sem)",
		gateway: "SBI",
		amount: "Rs. 1,200.00",
		lastStatus: "Success",
	},
];

export function TransactionHistoryPage() {
	const [selectedOrder, setSelectedOrder] = useState<TransactionRecord | null>(
		null,
	);

	return (
		<div className="space-y-5">
			<SubpageHeader
				title="Transaction History"
				description="Payment transactions for the current year. Use View Status to check pending gateway updates."
			/>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardContent className="px-0">
					<ScrollArea className="w-full">
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
								<tr>
									<th className="px-5 py-3 font-medium">Name</th>
									<th className="px-5 py-3 font-medium">Order ID</th>
									<th className="px-5 py-3 font-medium">Date</th>
									<th className="px-5 py-3 font-medium">Mode</th>
									<th className="px-5 py-3 text-right font-medium">Status</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{TRANSACTIONS.map((txn) => (
									<tr key={txn.orderId}>
										<td className="px-5 py-3 text-muted-foreground">
											{txn.name}
										</td>
										<td className="px-5 py-3 font-mono text-xs font-medium sm:text-sm">
											{txn.orderId}
										</td>
										<td className="px-5 py-3 text-muted-foreground tabular-nums">
											{txn.date}
										</td>
										<td className="px-5 py-3 text-xs font-medium uppercase">
											{txn.mode}
										</td>
										<td className="px-5 py-3 text-right">
											{txn.status === "Pending" ? (
												<Button
													size="xs"
													variant="outline"
													className="border-amber-500/40 bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300"
													onClick={() => setSelectedOrder(txn)}>
													<IconEye className="size-3.5" aria-hidden />
													<span>View Status</span>
												</Button>
											) : (
												<StatusPill tone="success">{txn.status}</StatusPill>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</CardContent>
				<Separator />
				<CardContent className="py-3 text-xs text-muted-foreground">
					Showing {TRANSACTIONS.length} results
				</CardContent>
			</Card>

			<Dialog
				open={selectedOrder !== null}
				onOpenChange={(open) => {
					if (!open) setSelectedOrder(null);
				}}>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>
							Details of Order Id :{" "}
							<span className="font-mono text-emerald-700 dark:text-emerald-400">
								{selectedOrder?.orderId}
							</span>
						</DialogTitle>
						<DialogDescription>
							Gateway status lookup for this payment order
						</DialogDescription>
					</DialogHeader>
					<div className="grid gap-4 text-sm sm:grid-cols-2">
						<div>
							<span className="text-xs text-muted-foreground">
								This Order id used For
							</span>
							<p className="font-medium">{selectedOrder?.usedFor}</p>
						</div>
						<div>
							<span className="text-xs text-muted-foreground">Used On</span>
							<p className="font-medium tabular-nums">
								{selectedOrder?.date}
							</p>
						</div>
						<div>
							<span className="text-xs text-muted-foreground">Gateway</span>
							<p className="font-medium">{selectedOrder?.gateway}</p>
						</div>
						<div>
							<span className="text-xs text-muted-foreground">Amount</span>
							<p className="font-medium tabular-nums">
								{selectedOrder?.amount}
							</p>
						</div>
						<div className="sm:col-span-2">
							<span className="text-xs text-muted-foreground">Last Status</span>
							<p className="font-semibold text-destructive">
								{selectedOrder?.lastStatus}
							</p>
						</div>
					</div>
					<DialogFooter>
						<Button
							size="sm"
							variant="outline"
							onClick={() => setSelectedOrder(null)}>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

export function ApplyForExitPage() {
	return (
		<div className="space-y-5">
			<SubpageHeader
				title="NEP Multiple Exit — Apply"
				description="Choose an exit award you are eligible for. Your application will move through the university verification levels."
			/>

			<Alert className="border-amber-500/35 bg-amber-500/10 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
				<IconAlertTriangle className="size-4" aria-hidden />
				<AlertDescription className="font-medium">
					NEP Exit applications are currently closed.
				</AlertDescription>
			</Alert>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardContent className="grid gap-4 pt-1 sm:grid-cols-2">
					<div>
						<p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
							Student
						</p>
						<p className="mt-1 font-semibold text-foreground tabular-nums">
							15242723042 · AARAV SEN
						</p>
						<p className="text-xs text-muted-foreground tabular-nums">
							Reg. 231520120418
						</p>
					</div>
					<div>
						<p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
							Course
						</p>
						<p className="mt-1 font-semibold text-foreground">
							Bachelor of Computer Application · UG
						</p>
						<p className="text-xs text-muted-foreground tabular-nums">
							Session: 2026-27 · Roll: 15242723042
						</p>
					</div>
				</CardContent>
			</Card>

			<section aria-label="Available exit options" className="space-y-3">
				<div>
					<h2 className="text-sm font-semibold text-foreground">
						Available exit options
					</h2>
					<p className="text-xs text-muted-foreground">
						Shows exits matching your course pattern (semester vs year), checked
						against your published pass record.
					</p>
				</div>

				<Card size="sm" className="[--card-spacing:--spacing(5)]">
					<CardHeader className="flex flex-row items-start justify-between gap-4">
						<div>
							<CardTitle className="text-sm font-semibold">
								Undergraduate Degree
							</CardTitle>
							<CardDescription className="text-xs">
								Three-Year Exit at NCrF Level 5.5 · SM06 · NCrF 5.5 ·
								Semester-wise
							</CardDescription>
						</div>
						<StatusPill tone="warning">Not eligible</StatusPill>
					</CardHeader>
					<CardContent className="pt-0 text-xs text-destructive">
						NEP Exit applications are closed right now.
					</CardContent>
				</Card>
			</section>

			<Card size="sm" className="gap-0 py-0 [--card-spacing:--spacing(5)]">
				<CardHeader className="py-4">
					<CardTitle className="text-sm font-semibold">My applications</CardTitle>
				</CardHeader>
				<Separator />
				<CardContent className="py-10 text-center text-sm text-muted-foreground">
					No applications yet.
				</CardContent>
			</Card>
		</div>
	);
}

type ProfileSection = "overview" | "media" | "abc" | "security";

const PROFILE_SUBMENU: {
	id: ProfileSection;
	label: string;
	icon: typeof IconUser;
}[] = [
	{ id: "overview", label: "Overview", icon: IconUser },
	{ id: "media", label: "Photo & signature", icon: IconPhoto },
	{ id: "abc", label: "ABC ID", icon: IconId },
	{ id: "security", label: "Security", icon: IconShieldLock },
];

export function ProfileAndPasswordPage() {
	const [section, setSection] = usePersistedState<ProfileSection>(
		"profile:section",
		"overview",
	);
	const [mobile, setMobile] = usePersistedState("profile:mobile", "9830042150");
	const [email, setEmail] = usePersistedState(
		"profile:email",
		"aarav.sen.demo@example.com",
	);
	const [editingContact, setEditingContact] = useState<"mobile" | "email" | null>(
		null,
	);
	const [contactDraft, setContactDraft] = useState("");
	const [photoName, setPhotoName] = usePersistedState(
		"profile:photo-name",
		"passport-photo.jpg",
	);
	const avatarSrc = useStudentAvatar();
	const [signatureName, setSignatureName] = usePersistedState(
		"profile:signature-name",
		"signature.jpg",
	);
	const [abcId, setAbcId] = usePersistedState("profile:abc-id", "");
	const [abcDraft, setAbcDraft] = useState("");
	const [abcError, setAbcError] = useState("");
	const [twoFaEnabled, setTwoFaEnabled] = usePersistedState(
		"profile:two-fa",
		false,
	);

	const [currentPw, setCurrentPw] = useState("");
	const [newPw, setNewPw] = useState("");
	const [confirmPw, setConfirmPw] = useState("");
	const [pwStatus, setPwStatus] = useState("");

	const openContactEdit = (field: "mobile" | "email") => {
		setEditingContact(field);
		setContactDraft(field === "mobile" ? mobile : email);
	};

	const saveContact = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!contactDraft.trim()) return;
		if (editingContact === "mobile") {
			setMobile(contactDraft.trim());
		} else if (editingContact === "email") {
			setEmail(contactDraft.trim());
		}
		setEditingContact(null);
	};

	const saveAbcId = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const cleaned = abcDraft.trim();
		if (!/^\d{12}$/.test(cleaned)) {
			setAbcError("Enter a valid 12-digit numeric ABC ID (digits 0–9 only).");
			return;
		}
		setAbcId(cleaned);
		setAbcError("");
	};

	const handlePasswordSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!currentPw || !newPw || newPw !== confirmPw) {
			setPwStatus("Enter current password and matching new passwords.");
			return;
		}
		setPwStatus("Password updated successfully.");
		setCurrentPw("");
		setNewPw("");
		setConfirmPw("");
	};

	return (
		<div className="space-y-6">
			<SubpageHeader
				title="Profile"
				description="Manage student identity, documents, Academic Bank of Credits, and security"
			/>

			<Card size="sm" className="[--card-spacing:--spacing(5)]">
				<CardContent className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3.5">
						<div className="size-12 shrink-0 overflow-hidden rounded-md bg-muted">
							<img
								src={avatarSrc}
								alt="Aarav Sen"
								className="size-full object-cover"
							/>
						</div>
						<div>
							<p className="font-heading text-base font-semibold tracking-tight">
								AARAV SEN
							</p>
							<p className="text-xs text-muted-foreground tabular-nums">
								Roll 15242723042 · BCA (427)
							</p>
						</div>
					</div>
					<div className="flex flex-wrap gap-3 text-xs">
						<div className="flex items-center gap-2 rounded-md border px-3 py-1.5">
							<span className="text-muted-foreground">Mobile:</span>
							<span className="font-medium tabular-nums">{mobile}</span>
							<button
								type="button"
								onClick={() => openContactEdit("mobile")}
								className="font-medium text-primary underline-offset-4 hover:underline">
								Change
							</button>
						</div>
						<div className="flex items-center gap-2 rounded-md border px-3 py-1.5">
							<span className="text-muted-foreground">Email:</span>
							<span className="font-medium">{email}</span>
							<button
								type="button"
								onClick={() => openContactEdit("email")}
								className="font-medium text-primary underline-offset-4 hover:underline">
								Change
							</button>
						</div>
					</div>
				</CardContent>
			</Card>

			<div className="grid gap-6 lg:grid-cols-[220px_1fr]">
				<nav aria-label="Profile sections" className="lg:sticky lg:top-6 lg:self-start">
					<ScrollArea className="w-full lg:w-auto">
						<div className="flex gap-1 pb-2 lg:flex-col lg:pb-0">
						{PROFILE_SUBMENU.map((item) => {
							const Icon = item.icon;
							const active = section === item.id;
							return (
								<button
									key={item.id}
									type="button"
									onClick={() => setSection(item.id)}
									className={`inline-flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
										active
											? "bg-accent text-accent-foreground"
											: "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
									}`}>
									<Icon className="size-4 shrink-0" aria-hidden />
									<span>{item.label}</span>
								</button>
							);
						})}
						</div>
						<ScrollBar orientation="horizontal" className="lg:hidden" />
					</ScrollArea>
				</nav>

				<div className="min-w-0 space-y-5">
					{section === "overview" && (
						<>
							<Card size="sm" className="[--card-spacing:--spacing(5)]">
								<CardHeader>
									<CardTitle className="text-sm font-semibold">
										Academic Details
									</CardTitle>
									<CardDescription>
										Currently linked course and institution information
									</CardDescription>
								</CardHeader>
								<CardContent className="grid gap-4 text-sm sm:grid-cols-2">
									<div>
										<p className="text-xs text-muted-foreground">Course</p>
										<p className="font-medium">
											427 · Bachelor of Computer Application
										</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">Institute</p>
										<p className="font-medium">
											152 · TECHNO INDIA (HOOGHLY CAMPUS)
										</p>
									</div>
								</CardContent>
							</Card>

							<Card size="sm" className="[--card-spacing:--spacing(5)]">
								<CardHeader>
									<CardTitle className="text-sm font-semibold">
										Personal Information
									</CardTitle>
									<CardDescription>
										Official student record used across admit cards and grade
										cards
									</CardDescription>
								</CardHeader>
								<CardContent className="grid gap-4 text-sm sm:grid-cols-2">
									<div>
										<p className="text-xs text-muted-foreground">Full Name</p>
										<p className="font-medium">AARAV SEN</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">
											Father&apos;s Name
										</p>
										<p className="font-medium">SUBRATA SEN</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">
											Mother&apos;s Name
										</p>
										<p className="font-medium">ANINDITA SEN</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">Gender</p>
										<p className="font-medium">MALE</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">Category</p>
										<p className="font-medium">GENERAL</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">
											Date of Birth
										</p>
										<p className="font-medium tabular-nums">14/05/2004</p>
									</div>
								</CardContent>
							</Card>
						</>
					)}

					{section === "media" && (
						<Card size="sm" className="[--card-spacing:--spacing(5)]">
							<CardHeader>
								<CardTitle className="text-sm font-semibold">
									Photo &amp; signature
								</CardTitle>
								<CardDescription>
									Shown on admit cards and applications. Upload JPEG/JPG files
									under 100 KB.
								</CardDescription>
							</CardHeader>
							<CardContent className="grid gap-4 sm:grid-cols-2">
								<div className="flex flex-col justify-between gap-4 rounded-md border p-4">
									<div className="space-y-2">
										<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
											Passport Photo (4.5 cm × 3.5 cm)
										</p>
										<div className="flex h-36 items-center justify-center overflow-hidden rounded-md border border-dashed bg-muted/30 text-xs text-muted-foreground">
											<img
												src={avatarSrc}
												alt={photoName}
												className="h-full w-28 object-cover"
											/>
										</div>
										<p className="text-xs text-muted-foreground">
											{photoName} · Scan at 100 dpi · Max 100 KB
										</p>
									</div>
									<label className="inline-flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-[11px] font-semibold tracking-widest uppercase hover:bg-muted">
										<IconUpload className="size-3.5" aria-hidden />
										<span>Change photo</span>
										<input
											type="file"
											accept=".jpg,.jpeg,.png"
											className="sr-only"
											onChange={(e) => {
												const file = e.target.files?.[0];
												if (!file) return;
												setPhotoName(file.name);
												const reader = new FileReader();
												reader.onload = () => {
													if (typeof reader.result === "string") {
														setStoredStudentAvatar(reader.result);
													}
												};
												reader.readAsDataURL(file);
											}}
										/>
									</label>
								</div>

								<div className="flex flex-col justify-between gap-4 rounded-md border p-4">
									<div className="space-y-2">
										<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
											Handwritten Signature
										</p>
										<div className="flex h-36 items-center justify-center rounded-md border border-dashed bg-muted/30 text-xs text-muted-foreground">
											{signatureName}
										</div>
										<p className="text-xs text-muted-foreground">
											White background scan · Max 100 KB · .jpeg / .jpg only
										</p>
									</div>
									<label className="inline-flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-[11px] font-semibold tracking-widest uppercase hover:bg-muted">
										<IconUpload className="size-3.5" aria-hidden />
										<span>Change signature</span>
										<input
											type="file"
											accept=".jpg,.jpeg"
											className="sr-only"
											onChange={(e) => {
												const file = e.target.files?.[0];
												if (file) setSignatureName(file.name);
											}}
										/>
									</label>
								</div>
							</CardContent>
						</Card>
					)}

					{section === "abc" && (
						<Card size="sm" className="[--card-spacing:--spacing(5)]">
							<CardHeader className="flex flex-row items-start justify-between gap-4">
								<div>
									<CardTitle className="text-sm font-semibold">ABC ID</CardTitle>
									<CardDescription>
										Academic Bank of Credits (12-digit DigiLocker ID)
									</CardDescription>
								</div>
								<StatusPill tone={abcId ? "success" : "neutral"}>
									{abcId ? "Linked" : "Not updated"}
								</StatusPill>
							</CardHeader>
							<CardContent className="space-y-4">
								<ul className="list-disc space-y-1 rounded-md border bg-muted/30 py-3 pr-4 pl-8 text-xs text-muted-foreground">
									<li>
										Enter your 12-digit ABC ID exactly as shown on DigiLocker /
										abc.gov.in.
									</li>
									<li>
										ABC ID must belong to you; mismatches can block credit
										transfer and exam processing.
									</li>
									<li>Use digits 0–9 only without spaces or letters.</li>
								</ul>

								<form onSubmit={saveAbcId} className="max-w-sm space-y-3">
									<div className="space-y-1.5">
										<Label htmlFor="abc-id-input">12-digit ABC ID</Label>
										<Input
											id="abc-id-input"
											inputMode="numeric"
											maxLength={12}
											placeholder="e.g. 123456789012"
											value={abcDraft}
											onChange={(e) => {
												setAbcDraft(e.target.value);
												if (abcError) setAbcError("");
											}}
										/>
									</div>
									{abcError && (
										<p role="alert" className="text-xs text-destructive">
											{abcError}
										</p>
									)}
									{abcId && !abcError && (
										<p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
											Current ABC ID: {abcId}
										</p>
									)}
									<Button type="submit" size="sm">
										Save ABC ID
									</Button>
								</form>
							</CardContent>
						</Card>
					)}

					{section === "security" && (
						<div className="grid gap-4 lg:grid-cols-2">
							<Card size="sm" className="[--card-spacing:--spacing(5)]">
								<CardHeader>
									<CardTitle className="text-sm font-semibold">
										Update Password
									</CardTitle>
									<CardDescription>
										Use a strong password to keep your account secure
									</CardDescription>
								</CardHeader>
								<CardContent>
									<form onSubmit={handlePasswordSubmit} className="space-y-3">
										<div className="space-y-1.5">
											<Label htmlFor="current-pw">Current password</Label>
											<Input
												id="current-pw"
												type="password"
												value={currentPw}
												onChange={(e) => setCurrentPw(e.target.value)}
											/>
										</div>
										<div className="space-y-1.5">
											<Label htmlFor="new-pw">New password</Label>
											<Input
												id="new-pw"
												type="password"
												value={newPw}
												onChange={(e) => setNewPw(e.target.value)}
											/>
										</div>
										<div className="space-y-1.5">
											<Label htmlFor="confirm-pw">Confirm password</Label>
											<Input
												id="confirm-pw"
												type="password"
												value={confirmPw}
												onChange={(e) => setConfirmPw(e.target.value)}
											/>
										</div>
										{pwStatus && (
											<p className="text-xs text-muted-foreground">
												{pwStatus}
											</p>
										)}
										<Button type="submit" size="sm">
											Change password
										</Button>
									</form>
								</CardContent>
							</Card>

							<Card size="sm" className="[--card-spacing:--spacing(5)]">
								<CardHeader className="flex flex-row items-start justify-between gap-4">
									<div>
										<CardTitle className="text-sm font-semibold">
											Two-Factor Authentication
										</CardTitle>
										<CardDescription>
											Protect your account with a one-time authenticator code
										</CardDescription>
									</div>
									<StatusPill tone={twoFaEnabled ? "success" : "neutral"}>
										{twoFaEnabled ? "Enabled" : "Disabled"}
									</StatusPill>
								</CardHeader>
								<CardContent className="space-y-4 text-sm">
									<p className="text-xs leading-relaxed text-muted-foreground">
										{twoFaEnabled
											? "2FA is active for your account. An authenticator code will be required at login."
											: "2FA is currently disabled. Enable it to verify sign-ins with Google Authenticator or another TOTP app."}
									</p>
									<Button
										type="button"
										variant={twoFaEnabled ? "outline" : "default"}
										size="sm"
										onClick={() => setTwoFaEnabled((prev) => !prev)}>
										{twoFaEnabled ? "Disable 2FA" : "Enable 2FA"}
									</Button>
								</CardContent>
							</Card>
						</div>
					)}
				</div>
			</div>

			<Dialog
				open={editingContact !== null}
				onOpenChange={(open) => {
					if (!open) setEditingContact(null);
				}}>
				<DialogContent className="sm:max-w-sm">
					<DialogHeader>
						<DialogTitle>
							Update {editingContact === "mobile" ? "Mobile Number" : "Email"}
						</DialogTitle>
						<DialogDescription>
							Used for examination alerts and OTP verification
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={saveContact} className="space-y-3">
						<div className="space-y-1.5">
							<Label htmlFor="contact-draft">
								{editingContact === "mobile" ? "Mobile number" : "Email address"}
							</Label>
							<Input
								id="contact-draft"
								type={editingContact === "email" ? "email" : "tel"}
								value={contactDraft}
								onChange={(e) => setContactDraft(e.target.value)}
							/>
						</div>
						<DialogFooter>
							<Button type="submit" size="sm">
								Save
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}

export function SupportPage() {
	const [subject, setSubject] = useState("");
	const [category, setCategory] = useState("Admit card & exam form");
	const [details, setDetails] = useState("");
	const [submitted, setSubmitted] = useState(false);

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		if (!subject.trim() || !details.trim()) return;
		setSubmitted(true);
		setSubject("");
		setDetails("");
	};

	return (
		<div className="space-y-6">
			<SubpageHeader
				title="Support"
				description="Get help with examination forms, fee payments, admit cards, and account access."
			/>

			<div className="grid gap-6 lg:grid-cols-5">
				<Card className="lg:col-span-3">
					<CardHeader>
						<CardTitle className="text-base">Raise a support request</CardTitle>
						<CardDescription>
							Describe the issue you are facing and the examination helpdesk will
							respond on your registered email.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-4">
							{submitted && (
								<Alert>
									<AlertDescription>
										Your support request has been recorded. Reference updates will
										be sent to your registered student email.
									</AlertDescription>
								</Alert>
							)}
							<div className="space-y-1.5">
								<Label htmlFor="support-category">Topic</Label>
								<DropdownMenu>
									<DropdownMenuTrigger
										render={
											<Button
												id="support-category"
												type="button"
												variant="outline"
												className="w-full justify-between font-normal"
											/>
										}>
										<span>{category}</span>
										<IconChevronDown className="size-4 opacity-60" aria-hidden />
									</DropdownMenuTrigger>
									<DropdownMenuContent align="start" className="w-64">
										<DropdownMenuRadioGroup
											value={category}
											onValueChange={setCategory}>
											<DropdownMenuRadioItem value="Admit card & exam form">
												Admit card & exam form
											</DropdownMenuRadioItem>
											<DropdownMenuRadioItem value="Fee payment & receipt">
												Fee payment & receipt
											</DropdownMenuRadioItem>
											<DropdownMenuRadioItem value="Results & marksheet">
												Results & marksheet
											</DropdownMenuRadioItem>
											<DropdownMenuRadioItem value="Profile & login">
												Profile & login
											</DropdownMenuRadioItem>
										</DropdownMenuRadioGroup>
									</DropdownMenuContent>
								</DropdownMenu>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="support-subject">Subject</Label>
								<Input
									id="support-subject"
									placeholder="Short summary of your issue"
									value={subject}
									onChange={(e) => setSubject(e.target.value)}
								/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="support-details">Details</Label>
								<textarea
									id="support-details"
									rows={4}
									placeholder="Include semester, paper code, or transaction ID if applicable"
									value={details}
									onChange={(e) => setDetails(e.target.value)}
									className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
								/>
							</div>
							<Button type="submit" size="sm">
								Submit request
							</Button>
						</form>
					</CardContent>
				</Card>

				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle className="text-base">Examination Helpdesk</CardTitle>
						<CardDescription>
							Official university support channels
						</CardDescription>
					</CardHeader>
					<CardContent className="space-y-3 text-sm">
						<div>
							<p className="font-medium">Email</p>
							<p className="text-muted-foreground">
								examcell@makautwb.ac.in
							</p>
						</div>
						<Separator />
						<div>
							<p className="font-medium">Working hours</p>
							<p className="text-muted-foreground">
								Monday – Friday, 10:30 AM – 5:30 PM IST
							</p>
						</div>
						<Separator />
						<div>
							<p className="font-medium">Main Campus</p>
							<p className="text-muted-foreground">
								NH-12 (Old NH-34), Simhat, Haringhata, Nadia, West Bengal 741249
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

export function FeedbackPage() {
	const [area, setArea] = useState("Overall experience");
	const [message, setMessage] = useState("");
	const [sent, setSent] = useState(false);

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		if (!message.trim()) return;
		setSent(true);
		setMessage("");
	};

	return (
		<div className="space-y-6">
			<SubpageHeader
				title="Feedback"
				description="Share suggestions or report usability issues to help improve the student experience."
			/>

			<Card className="max-w-2xl">
				<CardHeader>
					<CardTitle className="text-base">Send feedback</CardTitle>
					<CardDescription>
						Your comments help us prioritize improvements across forms, results,
						and navigation.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						{sent && (
							<Alert>
								<AlertDescription>
									Thank you for your feedback. It has been logged for our
									team.
								</AlertDescription>
							</Alert>
						)}
						<div className="space-y-1.5">
							<Label htmlFor="feedback-area">Area</Label>
							<DropdownMenu>
								<DropdownMenuTrigger
									render={
										<Button
											id="feedback-area"
											type="button"
											variant="outline"
											className="w-full justify-between font-normal"
										/>
									}>
									<span>{area}</span>
									<IconChevronDown className="size-4 opacity-60" aria-hidden />
								</DropdownMenuTrigger>
								<DropdownMenuContent align="start" className="w-64">
									<DropdownMenuRadioGroup value={area} onValueChange={setArea}>
										<DropdownMenuRadioItem value="Overall experience">
											Overall experience
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="Results & transcripts">
											Results & transcripts
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="Exam forms & admit card">
											Exam forms & admit card
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="Payments & receipts">
											Payments & receipts
										</DropdownMenuRadioItem>
									</DropdownMenuRadioGroup>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
						<div className="space-y-1.5">
							<Label htmlFor="feedback-message">Your feedback</Label>
							<textarea
								id="feedback-message"
								rows={5}
								placeholder="What worked well, or what could be clearer or faster?"
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
							/>
						</div>
						<Button type="submit" size="sm">
							Send feedback
						</Button>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
