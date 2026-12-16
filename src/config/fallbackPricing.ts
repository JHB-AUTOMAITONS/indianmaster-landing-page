import type { PublicAddon, PublicPlan } from "@/lib/api/pricing";

/**
 * Approved prices from the client details form, shown only when the pricing API
 * is not configured or cannot be reached. Live API data always takes precedence.
 */

const base = {
  role: "HIRER",
  currency: "INR",
  durationDays: null,
  description: "",
  isCustom: false,
  monthlyDurationDays: null,
  annualDurationDays: null,
  jobPostLimitUnlimited: false,
} as const;

export const fallbackPlans: PublicPlan[] = [
  {
    ...base, id: "fallback-free", name: "Free", displayOrder: 1,
    price: 0, monthlyPrice: 0, annualPrice: 0,
    jobPostLimit: 1, jobPostQuotaPeriod: "ROLLING_30D", jobLiveDays: 15,
    contactViewLimit: 10, contactViewLimitUnlimited: false, contactViewQuotaPeriod: "PER_JOB",
    features: ["Employer profile", "View applicants to your own post"],
  },
  {
    ...base, id: "fallback-starter", name: "Starter", displayOrder: 2,
    price: 1999, monthlyPrice: 1999, annualPrice: 19999,
    jobPostLimit: 5, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 30,
    contactViewLimit: 100, contactViewLimitUnlimited: false, contactViewQuotaPeriod: "MONTHLY",
    features: ["Employer profile", "Candidate database access", "Applicant management"],
  },
  {
    ...base, id: "fallback-professional", name: "Professional", displayOrder: 3,
    price: 4999, monthlyPrice: 4999, annualPrice: 49999,
    jobPostLimit: 20, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 30,
    contactViewLimit: null, contactViewLimitUnlimited: true, contactViewQuotaPeriod: "UNLIMITED",
    features: ["Advanced candidate search", "Unlimited profile viewing", "Priority listings", "Applicant tracking", "Recruitment reports"],
  },
  {
    ...base, id: "fallback-enterprise", name: "Enterprise", displayOrder: 4,
    price: 9999, monthlyPrice: 9999, annualPrice: 99999,
    jobPostLimit: 50, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 45,
    contactViewLimit: null, contactViewLimitUnlimited: true, contactViewQuotaPeriod: "UNLIMITED",
    features: ["Multiple branch management", "Advanced dashboard", "Priority candidate search", "Analytics", "Dedicated support", "Multiple employer accounts"],
  },
];

export const fallbackAddons: PublicAddon[] = [
  { id: "fallback-single", code: "SINGLE_JOB_POST", name: "Single job posting", description: "Live for 30 days. No plan needed.", price: 499, displayOrder: 1 },
  { id: "fallback-featured", code: "FEATURED_PROMOTION", name: "Featured job promotion", description: "Top placement for 7 days. An add-on to an existing live post; it does not extend the post's live days.", price: 999, displayOrder: 2 },
  { id: "fallback-custom", code: "CUSTOM_ENTERPRISE", name: "Custom enterprise package", description: "For larger or specific hiring needs. Price is negotiable.", price: null, displayOrder: 3 },
];
