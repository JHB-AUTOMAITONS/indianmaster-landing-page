export type AccountType = "employer" | "job_seeker";

export interface DeletionRequestInput {
  fullName: string;
  mobile: string;
  email: string;
  accountType: AccountType | "";
  reason: string;
  confirmed: boolean;
}

export type DeletionRequestErrors = Partial<Record<keyof DeletionRequestInput, string>>;

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  employer: "Restaurant / Employer",
  job_seeker: "Job Seeker",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalises an Indian mobile number to its 10-digit form.
 * Accepts optional "+91", "91" or "0" prefixes and spaces/dashes.
 * Returns null if it is not a valid Indian mobile number.
 */
export const normaliseIndianMobile = (raw: string): string | null => {
  let digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
};

export const validateDeletionRequest = (input: DeletionRequestInput): DeletionRequestErrors => {
  const errors: DeletionRequestErrors = {};
  if (input.fullName.trim().length < 2) errors.fullName = "Please enter the name on your account.";
  if (!normaliseIndianMobile(input.mobile))
    errors.mobile = "Please enter the 10-digit Indian mobile number registered with IndianMaster.";
  if (!EMAIL_RE.test(input.email.trim())) errors.email = "Please enter a valid email address so we can confirm your request.";
  if (!input.accountType) errors.accountType = "Please select your account type.";
  if (input.reason.length > 500) errors.reason = "Please keep the reason under 500 characters.";
  if (!input.confirmed) errors.confirmed = "Please confirm that you understand account deletion is permanent.";
  return errors;
};

/** Human-friendly reference such as "IMDEL-20261204-7K3QX9". */
export const generateRequestId = (now: Date = new Date()): string => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  return `IMDEL-${date}-${suffix}`;
};

/** Form-encoded payload for the existing Google Apps Script endpoint. */
export const buildDeletionPayload = (input: DeletionRequestInput, requestId: string, now: Date = new Date()) => {
  const data = new URLSearchParams();
  data.append("formType", "account_deletion");
  data.append("Request ID", requestId);
  data.append("Submitted At", now.toISOString());
  data.append("Full Name", input.fullName.trim());
  data.append("Mobile Number", normaliseIndianMobile(input.mobile) ?? input.mobile.trim());
  data.append("Email ID", input.email.trim());
  data.append("Account Type", input.accountType ? ACCOUNT_TYPE_LABELS[input.accountType] : "");
  data.append("Reason", input.reason.trim());
  data.append("Confirmed Permanent Deletion", input.confirmed ? "Yes" : "No");
  return data;
};
