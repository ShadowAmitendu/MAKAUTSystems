import type { StudentNavId } from "../student-nav";
import {
	AdmitCardPage,
	BacklogEnrollmentPage,
	BacklogFormPage,
	BacklogPapersPage,
	CaMarksPage,
	ExamFormPage,
	MarPage,
	MentorPage,
	MoocsHonoursPage,
	OpenOnlineExamPage,
	PcaMarksPage,
	RegularEnrollmentPage,
	ReviewFormPage,
	SpecialSupplementaryPage,
} from "./FormPages";
import {
	ApplyForExitPage,
	ChangeRequestsPage,
	FeedbackPage,
	FormPreviewPage,
	MakePaymentPage,
	ProfileAndPasswordPage,
	ResultsPage,
	SupportPage,
	TransactionHistoryPage,
} from "./MenuPages";

export function renderStudentSubpage(
	id: Exclude<StudentNavId, "dashboard">,
	onNavigate: (next: StudentNavId) => void,
	detailId: string | null,
	onSelectDetail: (detail: { id: string; label: string } | null) => void,
) {
	switch (id) {
		case "form-preview":
			return (
				<FormPreviewPage onGoToPayment={() => onNavigate("make-payment")} />
			);
		case "results":
			return <ResultsPage />;
		case "change-requests":
			return <ChangeRequestsPage />;
		case "make-payment":
			return <MakePaymentPage />;
		case "transaction-history":
			return <TransactionHistoryPage />;
		case "apply-for-exit":
			return <ApplyForExitPage />;
		case "profile-and-password":
			return <ProfileAndPasswordPage />;
		case "regular-enrollment":
			return (
				<RegularEnrollmentPage
					selectedId={detailId}
					onSelectDetail={onSelectDetail}
				/>
			);
		case "backlog-enrollment":
			return <BacklogEnrollmentPage />;
		case "exam-form":
			return <ExamFormPage />;
		case "admit-card":
			return (
				<AdmitCardPage
					selectedId={detailId}
					onSelectDetail={onSelectDetail}
				/>
			);
		case "special-supplementary":
			return <SpecialSupplementaryPage />;
		case "review-form":
			return <ReviewFormPage />;
		case "backlog-form":
			return <BacklogFormPage />;
		case "backlog-papers":
			return <BacklogPapersPage />;
		case "ca-marks":
			return <CaMarksPage />;
		case "pca-marks":
			return <PcaMarksPage />;
		case "mar":
			return (
				<MarPage
					selectedId={detailId}
					onSelectDetail={onSelectDetail}
				/>
			);
		case "moocs-honours":
			return <MoocsHonoursPage />;
		case "mentor":
			return <MentorPage />;
		case "open-online-exam":
			return <OpenOnlineExamPage />;
		case "support":
			return <SupportPage />;
		case "feedback":
			return <FeedbackPage />;
	}
}
