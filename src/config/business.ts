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

export interface PricingPlan {
  name: string;
  /** Price per month in Indian Rupees, before GST. */
  monthlyInr: number;
  /** Price per year in Indian Rupees, before GST. null = no annual option. */
  annualInr: number | null;
  jobPosts: string;
  liveFor: string;
  contactViews: string;
  features: string[];
  highlighted?: boolean;
}

/** Employer plans. Job seekers use the app free of charge. */
export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    monthlyInr: 0,
    annualInr: null,
    jobPosts: "1 per 30 days",
    liveFor: "15 days",
    contactViews: "10 per post",
    features: ["Employer profile", "View applicants to your own post"],
  },
  {
    name: "Starter",
    monthlyInr: 1999,
    annualInr: 19999,
    jobPosts: "5 active",
    liveFor: "30 days",
    contactViews: "100 per month",
    features: ["Employer profile", "Candidate database access", "Applicant management"],
  },
  {
    name: "Professional",
    monthlyInr: 4999,
    annualInr: 49999,
    jobPosts: "20 active",
    liveFor: "30 days",
    contactViews: "Unlimited",
    features: [
      "Advanced candidate search",
      "Unlimited profile viewing",
      "Priority listings",
      "Applicant tracking",
      "Recruitment reports",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthlyInr: 9999,
    annualInr: 99999,
    jobPosts: "50 active",
    liveFor: "45 days",
    contactViews: "Unlimited",
    features: [
      "Multiple branch management",
      "Advanced dashboard",
      "Priority candidate search",
      "Analytics",
      "Dedicated support",
      "Multiple employer accounts",
    ],
  },
];

export interface AddOn {
  name: string;
  /** Price in Indian Rupees before GST. null = negotiated. */
  priceInr: number | null;
  details: string;
}

export const addOns: AddOn[] = [
  { name: "Single job posting", priceInr: 499, details: "Live for 30 days. No plan needed." },
  {
    name: "Featured job promotion",
    priceInr: 999,
    details: "Top placement for 7 days. An add-on to an existing live post; it does not extend the post's live days.",
  },
  { name: "Custom enterprise package", priceInr: null, details: "For larger or specific hiring needs. Price is negotiable." },
];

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
