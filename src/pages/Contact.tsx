import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContactSection from "@/components/landing/ContactSection";
import PageLayout from "@/components/layout/PageLayout";
import { business } from "@/config/business";
import { pageSeo } from "@/config/seo";

const DetailCard = ({ icon: Icon, title, children }: { icon: typeof Mail; title: string; children: ReactNode }) => (
  <div className="flex min-w-0 gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
      <Icon className="h-5 w-5 text-primary" />
    </div>
    <div className="min-w-0">
      <h3 className="font-body text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <div className="mt-1.5 font-body text-base text-foreground [overflow-wrap:anywhere]">{children}</div>
    </div>
  </div>
);

const Contact = () => {
  const seo = pageSeo.contact;

  return (
    <PageLayout
      title="Contact Us"
      eyebrow="We're here to help"
      description="Questions about hiring, plans, payments or your account? Reach the IndianMaster team using the details below."
      path={seo.path}
      seoTitle={seo.title}
      seoDescription={seo.description}
      afterMain={<ContactSection />}
    >
      <section aria-labelledby="contact-details-heading">
        <h2 id="contact-details-heading" className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          Business contact details
        </h2>
        <p className="mt-2 font-body text-sm text-muted-foreground">
          IndianMaster is operated by <strong className="text-foreground">{business.legalName}</strong> · GSTIN{" "}
          {business.gstin}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <DetailCard icon={MapPin} title="Registered address">
            <address className="not-italic">
              {business.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </DetailCard>

          <DetailCard icon={Phone} title="Phone">
            <a href={`tel:${business.phone.replace(/\s+/g, "")}`} className="text-primary hover:underline">
              {business.phone}
            </a>
          </DetailCard>

          <DetailCard icon={Mail} title="Email">
            <a href={`mailto:${business.email}`} className="text-primary hover:underline">
              {business.email}
            </a>
          </DetailCard>

          <DetailCard icon={Clock} title="Support hours">
            {business.supportHours}
          </DetailCard>

          <DetailCard icon={ShieldCheck} title="Grievance Officer">
            {business.grievanceOfficer.name}
            <a href={`mailto:${business.grievanceOfficer.email}`} className="block text-primary hover:underline">
              {business.grievanceOfficer.email}
            </a>
          </DetailCard>
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-muted/50 p-5 font-body text-sm leading-relaxed text-muted-foreground">
          <h3 className="font-body text-base font-semibold text-foreground">Payment or account issues?</h3>
          <p className="mt-2">
            For payment, refund or activation queries, please include your registered mobile number and the Razorpay
            payment ID from your receipt. To remove your account, use our{" "}
            <Link to="/delete-account" className="text-primary underline underline-offset-2">
              account deletion request
            </Link>
            . See also our{" "}
            <Link to="/refund-policy" className="text-primary underline underline-offset-2">
              Refund &amp; Cancellation Policy
            </Link>{" "}
            and{" "}
            <Link to="/delivery-policy" className="text-primary underline underline-offset-2">
              Service Delivery Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
