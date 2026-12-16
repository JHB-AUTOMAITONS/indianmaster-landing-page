/**
 * Single source of truth for IndianMaster business, pricing and policy facts.
 * Update values here when business details, prices or policy terms change.
 */

export const SITE_URL = "https://indianmaster.com";
export const BRAND_NAME = "IndianMaster";

/**
 * Existing Google Apps Script endpoint already used by the homepage forms
 * (ContactSection, FindJobModal, FloatingActionButton). New forms post to
 * the same endpoint with their own `formType` value.
 */
export const FORM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbx4YogHHZz2IFOltvyn2CSu2CpLJO59OF1qeR1lwITdglfTl68nD6suq89nANocBoeY/exec";

export const business = {
  legalName: "Indian Hospitality Workforce Private Limited",
  address: ["3/476, Perumal Kovil Street", "Pidamaneri, Dharmapuri", "Tamil Nadu – 636701, India"],
  gstin: "33AAJCI1817K1ZK",
  jurisdiction: "Dharmapuri, Tamil Nadu",
  phone: "+91 8667361472",
  email: "support@indianmaster.com",
  supportHours: "Monday to Saturday, 9:00 AM – 6:00 PM (IST)",
  grievanceOfficer: { name: "S. Kumaravel", email: "grievance@indianmaster.com" },
};

// NOTE: The static `PricingPlan`/`pricingPlans` and `AddOn`/`addOns` exports that used to live
// here were removed because `src/pages/Pricing.tsx` now renders plans and add-ons live from the
// backend API via `usePricingData()` (see `src/lib/api/pricing.ts`). They were unused elsewhere
// (verified via grep across `src`) at the time of removal.

export const jobPostingRules: string[] = [
  "“Active” means job posts live at the same time. The limit applies at any point during the plan; on annual plans the same limit applies all year.",
  "When a job post is closed early or expires, its slot becomes free for a new post.",
  "A live job post can be edited at any time. Reposting an expired job counts as a new post.",
  "Free plan: 1 job post per 30-day cycle, live for 15 days. The next free post is available only when the 30-day cycle ends.",
  "When a plan expires, all live job posts are paused automatically and go live again on renewal (until their live days end).",
];

export const policy = {
  /** Date shown as "Last updated" on all legal pages. */
  lastUpdated: "8 December 2026",
  refundRequestWindow: "7 calendar days",
  refundProcessingTime: "5–7 business days",
  activationIssueResolution: "24 hours",
  renewalReminder: "3 days",
  deletionProcessingTime: "7 calendar days",
  privacyAcknowledgement: "48 hours",
  privacyResponse: "7 calendar days",
  financialRecordRetention: "8 years",
  securityLogRetention: "180 days",
};
