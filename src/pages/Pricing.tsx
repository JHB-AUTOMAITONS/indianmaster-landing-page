import { motion } from "framer-motion";
import { Check, CreditCard, FileText, RefreshCw, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { addOns, jobPostingRules, policy, pricingPlans, type PricingPlan } from "@/config/business";
import { pageSeo } from "@/config/seo";
import { cn } from "@/lib/utils";

const formatInr = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

const PlanCard = ({ plan, index }: { plan: PricingPlan; index: number }) => {
  const isFree = plan.monthlyInr === 0;
  const limits = [
    ["Job posts", plan.jobPosts],
    ["Each post live", plan.liveFor],
    ["Contact views", plan.contactViews],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className={cn(
        "relative flex flex-col rounded-2xl border bg-card p-6 shadow-card",
        plan.highlighted ? "border-primary shadow-elevated" : "border-border",
      )}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-6 rounded-full gradient-gold px-3 py-1 font-body text-xs font-semibold text-white">
          Recommended
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-foreground">{plan.name}</h3>
      <p className="mt-4 font-display text-3xl font-bold text-foreground">{formatInr(plan.monthlyInr)}</p>
      <p className="font-body text-sm font-medium text-muted-foreground">{isFree ? "No payment needed" : "per month + GST"}</p>
      <p className="mt-2 font-body text-sm text-muted-foreground">
        {plan.annualInr !== null ? `or ${formatInr(plan.annualInr)} / year + GST` : " "}
      </p>

      <dl className="mt-4 space-y-2 border-y border-border py-3 font-body text-sm">
        {limits.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-semibold text-foreground">{value}</dd>
          </div>
        ))}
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
        to="/contact"
        className={cn(
          "mt-6 block rounded-xl px-4 py-3 text-center font-body text-sm font-bold transition-transform hover:scale-[1.02]",
          plan.highlighted
            ? "gradient-gold text-white shadow-gold"
            : "border border-accent/40 text-foreground hover:border-accent hover:bg-accent/10",
        )}
      >
        {isFree ? "Request access" : `Enquire about ${plan.name}`}
      </Link>
    </motion.div>
  );
};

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
        <h2 id="plans-heading" className={headingClass}>
          Employer plans
        </h2>
        <p className="mt-2 font-body text-sm text-muted-foreground">
          Prices exclude GST. Annual plans save about 2 months compared with paying monthly.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </section>

      <section aria-labelledby="addons-heading" className="mt-12">
        <h2 id="addons-heading" className={headingClass}>
          Pay-per-job &amp; add-ons
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {addOns.map((item) => (
            <div key={item.name} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
              <p className="mt-3 font-display text-2xl font-bold text-foreground">
                {item.priceInr !== null ? (
                  <>
                    {formatInr(item.priceInr)}
                    <span className="ml-1 font-body text-sm font-medium text-muted-foreground">+ GST</span>
                  </>
                ) : (
                  "Negotiable"
                )}
              </p>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">{item.details}</p>
            </div>
          ))}
        </div>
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
