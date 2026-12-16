import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { useLocation, useSearchParams } from "react-router-dom";

/**
 * Plan context can arrive from the Pricing page's "Contact Sales" CTA either via
 * router state (`location.state.plan` / `planName`) or a `?plan=` query param.
 * Support both defensively since either mechanism may be used.
 */
const ENQUIRY_TYPES = [
  "General enquiry",
  "Pricing — Enterprise (Custom)",
  "Support / account issue",
  "Other",
] as const;

const isEnterpriseCustomValue = (value: unknown): boolean =>
  typeof value === "string" && /enterprise/i.test(value);

const useEnterprisePlanContext = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    const state = (location.state ?? null) as { plan?: string; planName?: string } | null;
    const queryPlan = searchParams.get("plan");

    const matched =
      isEnterpriseCustomValue(state?.plan) ||
      isEnterpriseCustomValue(state?.planName) ||
      isEnterpriseCustomValue(queryPlan);

    return {
      isEnterpriseCustom: matched,
      rawPlanContext: state?.planName ?? state?.plan ?? queryPlan ?? null,
    };
  }, [location.state, searchParams]);
};

const ContactSection = () => {
  const { isEnterpriseCustom, rawPlanContext } = useEnterprisePlanContext();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryType, setEnquiryType] = useState<string>(
    isEnterpriseCustom ? ENQUIRY_TYPES[1] : ENQUIRY_TYPES[0],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Convert to URLSearchParams so Apps Script can read `e.parameter` perfectly
    const data = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      data.append(key, value.toString());
    }
    data.append("formType", "restaurant");
    if (rawPlanContext) {
      data.append("Plan Context", rawPlanContext);
    }

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbx4YogHHZz2IFOltvyn2CSu2CpLJO59OF1qeR1lwITdglfTl68nD6suq89nANocBoeY/exec",
        {
          method: "POST",
          body: data,
          mode: "no-cors",
        }
      );
      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("Error! ", error);
      setSubmitted(true); // show success on cors issues
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 lg:py-16 gradient-section">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
              Get Started
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Request <span className="text-gradient-gold">Access</span>
            </h2>
            <p className="mt-3 font-body text-sm text-muted-foreground">
              Restaurant owners — fill in your details and we'll get you set up.
            </p>
            {isEnterpriseCustom && (
              <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-left">
                <Sparkles className="h-4 w-4 flex-shrink-0 text-accent" />
                <p className="font-body text-sm text-foreground">
                  You're enquiring about: <strong>Enterprise (Custom pricing)</strong>
                </p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-border/60 bg-white/60 p-6 shadow-elevated sm:p-8 backdrop-blur-xl"
          >
            {/* Subtle inner highlight */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-10 text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Send className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Request Received!
                </h3>
                <p className="mt-2 font-body text-sm text-muted-foreground">
                  We'll get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Enquiry Type
                  </label>
                  <select
                    required
                    name="Enquiry Type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Owner Name
                  </label>
                  <input
                    required
                    type="text"
                    name="Owner Name"
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Restaurant Name
                  </label>
                  <input
                    required
                    type="text"
                    name="Restaurant Name"
                    placeholder="Your restaurant name"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Mobile Number
                  </label>
                  <input
                    required
                    type="tel"
                    name="Mobile Number"
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Email ID
                  </label>
                  <input
                    required
                    type="email"
                    name="Email ID"
                    placeholder="you@restaurant.com"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full gradient-gold rounded-xl px-6 py-3.5 font-body text-sm font-bold text-white shadow-gold transition-shadow hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Request Access"}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
