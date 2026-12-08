export interface PageSeo {
  path: string;
  title: string;
  description: string;
  robots?: string;
}

/** Unique title, description and canonical path for each public page. */
export const pageSeo = {
  home: {
    path: "/",
    title: "IndianMaster — Hire Food & Hospitality Staff | About Us",
    description:
      "IndianMaster connects restaurants with skilled chefs, waiters and hospitality staff, and helps workers find food and hospitality jobs. Learn about us.",
  },
  pricing: {
    path: "/pricing",
    title: "Pricing — IndianMaster Plans in INR",
    description:
      "View IndianMaster subscription plans, prices in Indian Rupees (₹), included features and billing details for restaurant hiring.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us — IndianMaster",
    description:
      "Contact IndianMaster for support, hiring enquiries or account help. Find our business address, phone number and email, or request access.",
  },
  terms: {
    path: "/terms",
    title: "Terms & Conditions — IndianMaster",
    description:
      "Read the Terms & Conditions that govern use of the IndianMaster website and mobile app by restaurants, employers and job seekers.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy — IndianMaster",
    description:
      "How IndianMaster collects, uses, stores and protects personal data, including payments via Razorpay, data retention, deletion and your rights.",
  },
  refund: {
    path: "/refund-policy",
    title: "Refund & Cancellation Policy — IndianMaster",
    description:
      "IndianMaster refund and cancellation policy: eligibility, cancelling a plan, failed or duplicate payments and refund processing timelines.",
  },
  delivery: {
    path: "/delivery-policy",
    title: "Shipping / Service Delivery Policy — IndianMaster",
    description:
      "IndianMaster is a digital service. Learn how paid plans are activated on your account after payment, delivery timelines and how to get support.",
  },
  deleteAccount: {
    path: "/delete-account",
    title: "Delete Your Account — IndianMaster",
    description:
      "Request deletion of your IndianMaster account and personal data. Step-by-step instructions, verification, what is deleted and processing time.",
  },
} satisfies Record<string, PageSeo>;
