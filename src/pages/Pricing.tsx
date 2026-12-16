import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Check, CreditCard, FileText, RefreshCw, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { usePricingData } from "@/hooks/usePricingData";
import type { PublicAddon, PublicPlan } from "@/lib/api/pricing";
import { jobPostingRules, policy } from "@/config/business";
import { pageSeo } from "@/config/seo";
import { cn } from "@/lib/utils";

/** Formats a rupee amount as e.g. "₹1,999". */
const formatInr = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

type BillingCycle = "monthly" | "annual";

function jobQuotaPeriodLabel(period: PublicPlan["jobPostQuotaPeriod"]): string {
  switch (period) {
    case "ROLLING_30D":
      return "per 30 days";
    case "ACTIVE_CONCURRENT":
      return "active at a time";
    case "UNLIMITED":
      return "";
    default:
      return "";
  }
}

function contactQuotaPeriodLabel(period: PublicPlan["contactViewQuotaPeriod"]): string {
  switch (period) {
    case "PER_JOB":
      return "per job";
    case "MONTHLY":
      return "per month";
    case "UNLIMITED":
      return "";
    default:
      return "";
  }
}

function jobPostsLabel(plan: PublicPlan): string {
  if (plan.jobPostLimitUnlimited || plan.jobPostQuotaPeriod === "UNLIMITED") return "Unlimited";
  if (plan.jobPostLimit == null) return "—";
  const period = jobQuotaPeriodLabel(plan.jobPostQuotaPeriod);
  return period ? `${plan.jobPostLimit} ${period}` : `${plan.jobPostLimit}`;
}

function contactViewsLabel(plan: PublicPlan): string {
  if (plan.contactViewLimitUnlimited || plan.contactViewQuotaPeriod === "UNLIMITED") return "Unlimited";
  if (plan.contactViewLimit == null) return "—";
  const period = contactQuotaPeriodLabel(plan.contactViewQuotaPeriod);
  return period ? `${plan.contactViewLimit} ${period}` : `${plan.contactViewLimit}`;
}

/** Computes the "Save X%" badge text from real monthly/annual numbers only. Never invents a value. */
function annualSavingsLabel(monthlyPrice: number | null, annualPrice: number | null): string | null {
  if (monthlyPrice == null || annualPrice == null || monthlyPrice <= 0) return null;
  const yearlyAtMonthlyRate = monthlyPrice * 12;
  if (yearlyAtMonthlyRate <= 0) return null;
  const savingsPct = ((yearlyAtMonthlyRate - annualPrice) / yearlyAtMonthlyRate) * 100;
  if (!Number.isFinite(savingsPct) || savingsPct <= 0) return null;
  return `Save ${Math.round(savingsPct)}%`;
}

const PlanCardSkeleton = () => (
  <div className="relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
    <Skeleton className="h-7 w-2/3" />
    <Skeleton className="mt-4 h-9 w-1/2" />
    <Skeleton className="mt-2 h-4 w-1/3" />
    <div className="mt-4 space-y-2 border-y border-border py-3">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
    </div>
    <div className="mt-4 flex-1 space-y-2.5">
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
      <Skeleton className="h-4 w-5/6" />
    </div>
    <Skeleton className="mt-6 h-11 w-full rounded-xl" />
  </div>
);

const PlanCard = ({
  plan,
  index,
  billingCycle,
}: {
  plan: PublicPlan;
  index: number;
  billingCycle: BillingCycle;
}) => {
  const isAnnual = billingCycle === "annual";
  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
  const durationDays = isAnnual ? plan.annualDurationDays : plan.monthlyDurationDays;
  const isFree = !plan.isCustom && (plan.monthlyPrice === 0 || plan.price === 0);
  const savings = isAnnual ? null : annualSavingsLabel(plan.monthlyPrice, plan.annualPrice);
  // Highlight the "Professional" plan to match the previous static design's recommended badge.
  const highlighted = plan.name.trim().toLowerCase() === "professional";

  const limits: Array<[string, string]> = [
    ["Job posts", jobPostsLabel(plan)],
    ["Each post live", `${plan.jobLiveDays} days`],
    ["Contact views", contactViewsLabel(plan)],
  ];

  // Enterprise Custom (isCustom) carries navigation context to /contact as a query param
  // (not router `state`) so the link survives a full page reload / direct share, since this
  // is a public marketing page that can be deep-linked. The Contact page's own flow (owned by
  // another agent) is expected to read `?plan=` / `?planName=`.
  const ctaTo = plan.isCustom
    ? `/contact?plan=${encodeURIComponent(plan.planCode ?? "ENTERPRISE_CUSTOM")}&planName=${encodeURIComponent(plan.name)}`
    : "/contact";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className={cn(
        "relative flex flex-col rounded-2xl border bg-card p-6 shadow-card",
        highlighted ? "border-primary shadow-elevated" : "border-border",
      )}
    >
      {highlighted && (
        <span className="absolute -top-3 left-6 rounded-full gradient-gold px-3 py-1 font-body text-xs font-semibold text-white">
          Recommended
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-foreground">{plan.name}</h3>

      {plan.isCustom || price == null ? (
        <p className="mt-4 font-display text-3xl font-bold text-foreground">Custom pricing</p>
      ) : (
        <p className="mt-4 font-display text-3xl font-bold text-foreground">{formatInr(price)}</p>
      )}

      <p className="font-body text-sm font-medium text-muted-foreground">
        {plan.isCustom || price == null
          ? "Contact Sales"
          : isFree
            ? "No payment needed"
            : `per ${isAnnual ? "year" : "month"} + GST`}
      </p>

      {!plan.isCustom && (
        <p className="mt-2 font-body text-sm text-muted-foreground">
          {savings ? (
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
              {savings}
            </span>
          ) : (
            " "
          )}
        </p>
      )}

      <dl className="mt-4 space-y-2 border-y border-border py-3 font-body text-sm">
        {limits.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-semibold text-foreground">{value}</dd>
          </div>
        ))}
        {!plan.isCustom && durationDays != null && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Billing cycle</dt>
            <dd className="text-right font-semibold text-foreground">{durationDays} days</dd>
          </div>
        )}
      </dl>

      <ul className="mt-4 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 font-body text-sm text-foreground/85">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        to={ctaTo}
        className={cn(
          "mt-6 block rounded-xl px-4 py-3 text-center font-body text-sm font-bold transition-transform hover:scale-[1.02]",
          highlighted
            ? "gradient-gold text-white shadow-gold"
            : "border border-accent/40 text-foreground hover:border-accent hover:bg-accent/10",
        )}
      >
        {plan.isCustom ? "Contact Sales" : isFree ? "Request access" : `Enquire about ${plan.name}`}
      </Link>
    </motion.div>
  );
};

const AddonCardSkeleton = () => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
    <Skeleton className="h-6 w-1/2" />
    <Skeleton className="mt-3 h-8 w-1/3" />
    <Skeleton className="mt-3 h-4 w-full" />
    <Skeleton className="mt-1 h-4 w-3/4" />
  </div>
);

const AddonCard = ({ addon }: { addon: PublicAddon }) => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
    <h3 className="font-display text-lg font-semibold text-foreground">{addon.name}</h3>
    <p className="mt-3 font-display text-2xl font-bold text-foreground">
      {addon.price == null ? (
        "Negotiable"
      ) : (
        <>
          {formatInr(addon.price)}
          <span className="ml-1 font-body text-sm font-medium text-muted-foreground">+ GST</span>
        </>
      )}
    </p>
    <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">{addon.description}</p>
    <Link
      to="/contact"
      className="mt-4 inline-block font-body text-sm font-semibold text-primary underline underline-offset-2"
    >
      Learn more
    </Link>
  </div>
);

const billingFacts = [
  {
    icon: CreditCard,
    title: "Secure payments in INR",
    body: (
      <>
        All prices are in Indian Rupees (₹). Payments are processed by Razorpay using the payment methods offered at
        checkout. IndianMaster does not store your card or bank details.
      </>
    ),
  },
  {
    icon: FileText,
    title: "GST is extra",
    body: <>GST is charged on top of all prices shown on this page.</>,
  },
  {
    icon: RefreshCw,
    title: "No auto-renewal",
    body: (
      <>
        Plans do not renew automatically. We send a reminder {policy.renewalReminder} before expiry. On expiry, paid
        features stop and live job posts are paused until you buy the plan again in the app. See our{" "}
        <Link to="/refund-policy" className="text-primary underline underline-offset-2">
          Refund &amp; Cancellation Policy
        </Link>
        .
      </>
    ),
  },
  {
    icon: Zap,
    title: "Instant digital activation",
    body: (
      <>
        Plans are activated in the IndianMaster app immediately after successful payment confirmation. Nothing is
        shipped. See our{" "}
        <Link to="/delivery-policy" className="text-primary underline underline-offset-2">
          Service Delivery Policy
        </Link>
        .
      </>
    ),
  },
];

const headingClass = "font-display text-2xl font-bold text-foreground sm:text-3xl";

const Pricing = () => {
  const seo = pageSeo.pricing;
  const { plans, addons, isLoading, error, refetch } = usePricingData();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const sortedPlans = plans ? [...plans].sort((a, b) => a.displayOrder - b.displayOrder) : undefined;
  const sortedAddons = addons ? [...addons].sort((a, b) => a.displayOrder - b.displayOrder) : undefined;

  return (
    <PageLayout
      title="Pricing"
      eyebrow="Plans & Pricing"
      description="Plans for employers hiring food and hospitality staff. Job seekers register and use IndianMaster free of charge."
      path={seo.path}
      seoTitle={seo.title}
      seoDescription={seo.description}
    >
      <section aria-labelledby="plans-heading">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="plans-heading" className={headingClass}>
              Employer plans
            </h2>
            <p className="mt-2 font-body text-sm text-muted-foreground">
              Prices exclude GST. Annual plans can save compared with paying monthly.
            </p>
          </div>

          {!error && (
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex rounded-xl border border-border bg-card p-1 shadow-soft"
            >
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                aria-pressed={billingCycle === "monthly"}
                className={cn(
                  "rounded-lg px-4 py-2 font-body text-sm font-semibold transition-colors",
                  billingCycle === "monthly" ? "gradient-gold text-white" : "text-muted-foreground hover:text-foreground",
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                aria-pressed={billingCycle === "annual"}
                className={cn(
                  "rounded-lg px-4 py-2 font-body text-sm font-semibold transition-colors",
                  billingCycle === "annual" ? "gradient-gold text-white" : "text-muted-foreground hover:text-foreground",
                )}
              >
                Annual
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-7 flex flex-col items-center gap-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <div>
              <p className="font-body text-base font-semibold text-foreground">Couldn&apos;t load pricing plans</p>
              <p className="mt-1 font-body text-sm text-muted-foreground">
                {error.message || "Something went wrong while fetching the latest plans. Please try again."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-xl gradient-gold px-5 py-2.5 font-body text-sm font-bold text-white shadow-gold transition-transform hover:scale-[1.02]"
            >
              Retry
            </button>
          </div>
        )}

        {!error && isLoading && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <PlanCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!error && !isLoading && sortedPlans && sortedPlans.length === 0 && (
          <div className="mt-7 rounded-2xl border border-border bg-card p-8 text-center font-body text-sm text-muted-foreground shadow-soft">
            No plans are available right now. Please check back shortly or{" "}
            <Link to="/contact" className="text-primary underline underline-offset-2">
              contact us
            </Link>
            .
          </div>
        )}

        {!error && !isLoading && sortedPlans && sortedPlans.length > 0 && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sortedPlans.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} index={i} billingCycle={billingCycle} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="addons-heading" className="mt-12">
        <h2 id="addons-heading" className={headingClass}>
          Pay-per-job &amp; add-ons
        </h2>

        {!error && isLoading && (
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <AddonCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!error && !isLoading && sortedAddons && sortedAddons.length === 0 && (
          <div className="mt-5 rounded-2xl border border-border bg-card p-6 text-center font-body text-sm text-muted-foreground shadow-soft">
            No add-ons are available right now.
          </div>
        )}

        {!error && !isLoading && sortedAddons && sortedAddons.length > 0 && (
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {sortedAddons.map((addon) => (
              <AddonCard key={addon.id} addon={addon} />
            ))}
          </div>
        )}
      </section>

      <section id="job-posting-rules" aria-labelledby="rules-heading" className="mt-12 scroll-mt-24">
        <h2 id="rules-heading" className={headingClass}>
          Job posting rules
        </h2>
        <ul className="mt-5 list-disc space-y-2 rounded-2xl border border-border bg-card p-6 pl-10 font-body text-sm leading-relaxed text-foreground/85 shadow-soft marker:text-primary">
          {jobPostingRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="billing-heading" className="mt-12">
        <h2 id="billing-heading" className={headingClass}>
          Subscription &amp; billing details
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {billingFacts.map((f) => (
            <div key={f.title} className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-body text-base font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Pricing;
