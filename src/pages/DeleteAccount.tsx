import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import LegalDocument, { type LegalSectionData } from "@/components/layout/LegalDocument";
import { ContactBlock, LastUpdated, SupportEmail } from "@/components/layout/LegalBits";
import PageLayout from "@/components/layout/PageLayout";
import { business, FORM_ENDPOINT, policy } from "@/config/business";
import { pageSeo } from "@/config/seo";
import {
  ACCOUNT_TYPE_LABELS,
  buildDeletionPayload,
  generateRequestId,
  validateDeletionRequest,
  type AccountType,
  type DeletionRequestErrors,
  type DeletionRequestInput,
} from "@/lib/accountDeletion";
import { cn } from "@/lib/utils";

const inputClass =
  "mt-1.5 w-full rounded-xl border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

const emptyForm: DeletionRequestInput = {
  fullName: "",
  mobile: "",
  email: "",
  accountType: "",
  reason: "",
  confirmed: false,
};

const mailtoHref = (requestId?: string) => {
  const subject = requestId ? `Account Deletion Request ${requestId}` : "Account Deletion Request";
  const lines = ["Please delete my IndianMaster account and associated personal data.", ""];
  if (requestId) lines.push(`Request ID: ${requestId}`);
  lines.push("Full name: ", "Registered mobile number: ", "Account type (Restaurant / Employer or Job Seeker): ");
  const body = lines.join("\n");
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} role="alert" className="mt-1.5 font-body text-xs text-destructive">
      {message}
    </p>
  ) : null;

const DeletionRequestForm = () => {
  const [form, setForm] = useState<DeletionRequestInput>(emptyForm);
  const [errors, setErrors] = useState<DeletionRequestErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [requestId, setRequestId] = useState<string>("");

  const update = <K extends keyof DeletionRequestInput>(key: K, value: DeletionRequestInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateDeletionRequest(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`del-${first}`)?.focus();
      return;
    }

    const id = generateRequestId();
    setStatus("submitting");
    try {
      // Same Google Apps Script endpoint and transport as the existing homepage forms.
      await fetch(FORM_ENDPOINT, { method: "POST", body: buildDeletionPayload(form, id), mode: "no-cors" });
      setRequestId(id);
      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      console.error("Account deletion request failed", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
          <div>
            <h3 className="!mt-0 font-display text-xl font-semibold text-foreground">Deletion request submitted</h3>
            <p className="!mb-2 mt-2">
              Your request reference is <strong className="font-mono">{requestId}</strong>. Please save it for your
              records.
            </p>
            <p className="!mb-0">
              Our team will contact you on your registered mobile number or email to verify that you own the account
              before anything is deleted. Your request is completed within {policy.deletionProcessingTime} of
              verification. You can also <a href={mailtoHref(requestId)}>email us about this request</a>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Account deletion request"
      className="rounded-2xl border border-border/60 bg-white/70 p-6 shadow-card backdrop-blur-xl sm:p-8"
    >
      {status === "error" && (
        <div role="alert" className="mb-6 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
          <span>
            We couldn't send your request. Please check your internet connection and try again, or{" "}
            <a href={mailtoHref()}>email us your request</a>.
          </span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="del-fullName" className="font-body text-sm font-medium text-foreground">
            Full name (as on your account)
          </label>
          <input
            id="del-fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "del-fullName-error" : undefined}
            className={cn(inputClass, errors.fullName ? "border-destructive" : "border-border")}
            placeholder="Your full name"
          />
          <FieldError id="del-fullName-error" message={errors.fullName} />
        </div>

        <div>
          <label htmlFor="del-mobile" className="font-body text-sm font-medium text-foreground">
            Registered mobile number
          </label>
          <input
            id="del-mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "del-mobile-error" : undefined}
            className={cn(inputClass, errors.mobile ? "border-destructive" : "border-border")}
            placeholder="10-digit mobile number"
          />
          <FieldError id="del-mobile-error" message={errors.mobile} />
        </div>

        <div>
          <label htmlFor="del-email" className="font-body text-sm font-medium text-foreground">
            Email address
          </label>
          <input
            id="del-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "del-email-error" : undefined}
            className={cn(inputClass, errors.email ? "border-destructive" : "border-border")}
            placeholder="you@example.com"
          />
          <FieldError id="del-email-error" message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="del-accountType" className="font-body text-sm font-medium text-foreground">
            Account type
          </label>
          <select
            id="del-accountType"
            value={form.accountType}
            onChange={(e) => update("accountType", e.target.value as AccountType | "")}
            aria-invalid={Boolean(errors.accountType)}
            aria-describedby={errors.accountType ? "del-accountType-error" : undefined}
            className={cn(inputClass, errors.accountType ? "border-destructive" : "border-border")}
          >
            <option value="">Select account type</option>
            {(Object.keys(ACCOUNT_TYPE_LABELS) as AccountType[]).map((key) => (
              <option key={key} value={key}>
                {ACCOUNT_TYPE_LABELS[key]}
              </option>
            ))}
          </select>
          <FieldError id="del-accountType-error" message={errors.accountType} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="del-reason" className="font-body text-sm font-medium text-foreground">
            Reason for leaving <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="del-reason"
            rows={3}
            maxLength={500}
            value={form.reason}
            onChange={(e) => update("reason", e.target.value)}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "del-reason-error" : undefined}
            className={cn(inputClass, "resize-y", errors.reason ? "border-destructive" : "border-border")}
            placeholder="Tell us why you're leaving (helps us improve)"
          />
          <FieldError id="del-reason-error" message={errors.reason} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="del-confirmed" className="flex items-start gap-3 font-body text-sm text-foreground">
            <input
              id="del-confirmed"
              type="checkbox"
              checked={form.confirmed}
              onChange={(e) => update("confirmed", e.target.checked)}
              aria-invalid={Boolean(errors.confirmed)}
              aria-describedby={errors.confirmed ? "del-confirmed-error" : undefined}
              className="mt-1 h-4 w-4 flex-shrink-0 rounded border-border accent-primary"
            />
            <span>
              I understand that deleting my account is permanent. My profile, listings and applications will be
              removed and cannot be recovered, and any active paid plan will end.
            </span>
          </label>
          <FieldError id="del-confirmed-error" message={errors.confirmed} />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full gradient-gold rounded-xl px-6 py-3.5 font-body text-sm font-bold text-white shadow-gold transition-shadow hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Submitting request..." : "Submit deletion request"}
      </button>
      <p className="!mb-0 mt-3 text-center font-body text-xs text-muted-foreground">
        No login required. We will verify your identity before deleting anything.
      </p>
    </form>
  );
};

const DeleteAccount = () => {
  const seo = pageSeo.deleteAccount;

  const sections: LegalSectionData[] = [
    {
      id: "about-deletion",
      title: "About account deletion",
      content: (
        <p>
          You can ask us to permanently delete your IndianMaster account — whether you use IndianMaster as a
          restaurant / employer or as a job seeker — together with the personal data associated with it. This applies
          to accounts created in the IndianMaster app on Android or iOS and on this website. You do not need to log in
          to make a request.
        </p>
      ),
    },
    {
      id: "how-to-request",
      title: "How to request deletion",
      content: (
        <>
          <p>
            <strong>In the app:</strong> you can delete your account directly inside the IndianMaster app.
          </p>
          <p>
            <strong>Without the app:</strong> request deletion on this page, with no login:
          </p>
          <ol>
            <li>Fill in the form below with the name, mobile number and email address registered with your account.</li>
            <li>Select your account type and confirm that you understand deletion is permanent.</li>
            <li>Submit the form. You will see a request reference number — keep it for your records.</li>
            <li>We contact you to verify that the account belongs to you.</li>
            <li>Once verified, we delete your account and confirm when it is done.</li>
          </ol>
          <div id="request-form" className="mt-6 scroll-mt-32">
            <DeletionRequestForm />
          </div>
          <p className="mt-6">
            Prefer email? Write to <SupportEmail /> from your registered email address with the subject "Account
            Deletion Request" and include your full name, registered mobile number and account type.
          </p>
        </>
      ),
    },
    {
      id: "verification",
      title: "How we verify your request",
      content: (
        <>
          <p>
            To protect you from someone else deleting your account, we confirm that you own the account before we
            delete anything. We will contact you on the mobile number or email address registered with your account
            to confirm the request.
          </p>
          <p>
            We never ask for your password, OTPs for other services, or payment details as part of verification. If
            we cannot verify ownership, the account will not be deleted and we will let you know.
          </p>
        </>
      ),
    },
    {
      id: "data-deleted",
      title: "Data that is deleted",
      content: (
        <>
          <p>The following is deleted or anonymised, subject to applicable law:</p>
          <ul>
            <li>Your account and login details.</li>
            <li>
              Your profile information — name, mobile number, email address, location, skills, experience or business
              details.
            </li>
            <li>Profile photos, documents and resumes you uploaded.</li>
            <li>Job listings you posted and applications you made.</li>
            <li>Enquiry and access-request form submissions linked to your mobile number or email.</li>
          </ul>
        </>
      ),
    },
    {
      id: "data-retained",
      title: "Data we keep",
      content: (
        <>
          <p>Some data is kept for a limited time after deletion:</p>
          <ul>
            <li>
              <strong>Payment records, invoices and transaction history:</strong> {policy.financialRecordRetention}, for
              tax and accounting compliance and dispute resolution.
            </li>
            <li>
              <strong>Security and fraud-prevention logs:</strong> {policy.securityLogRetention}, for platform security.
            </li>
          </ul>
          <p>
            See our <Link to="/privacy-policy">Privacy Policy</Link> for more.
          </p>
        </>
      ),
    },
    {
      id: "timeline",
      title: "Processing timeline",
      content: (
        <p>
          We complete deletion within <strong>{policy.deletionProcessingTime}</strong> after verifying a valid request,
          subject to legal data-retention requirements, and confirm to you when it is done.
        </p>
      ),
    },
    {
      id: "support",
      title: "Need help?",
      content: <ContactBlock />,
    },
  ];

  return (
    <PageLayout
      title="Account Deletion"
      eyebrow="Your data, your choice"
      description="Request permanent deletion of your IndianMaster account and personal data. No login required."
      path={seo.path}
      seoTitle={seo.title}
      seoDescription={seo.description}
      meta={<LastUpdated />}
      width="document"
    >
      <LegalDocument sections={sections} />
    </PageLayout>
  );
};

export default DeleteAccount;
