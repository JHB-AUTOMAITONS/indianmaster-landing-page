import { Link } from "react-router-dom";
import LegalDocument, { type LegalSectionData } from "@/components/layout/LegalDocument";
import { ContactBlock, LastUpdated, SupportEmail } from "@/components/layout/LegalBits";
import PageLayout from "@/components/layout/PageLayout";
import { policy } from "@/config/business";
import { pageSeo } from "@/config/seo";

const sections: LegalSectionData[] = [
  {
    id: "scope",
    title: "Scope",
    content: (
      <>
        <p>
          This policy applies to paid IndianMaster plans, single job postings and featured job promotions paid for
          through Razorpay. Current plans and prices are listed on our <Link to="/pricing">Pricing</Link> page.
        </p>
        <p>
          If you bought through Google Play or Apple App Store billing, refunds are handled by that store under its
          own refund policy.
        </p>
      </>
    ),
  },
  {
    id: "cancellation",
    title: "Cancelling a plan",
    content: (
      <>
        <p>
          You can cancel a paid plan by contacting us at <SupportEmail /> or through the{" "}
          <Link to="/contact">Contact Us</Link> page, quoting your registered mobile number.
        </p>
        <ul>
          <li>Paid features continue until the end of the current subscription period.</li>
          <li>Plans do not renew automatically, so you are not charged again unless you buy a plan again.</li>
        </ul>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Refund window and eligibility",
    content: (
      <>
        <p>
          Refund requests must be made within <strong>{policy.refundRequestWindow}</strong> from the date of purchase,
          subject to the eligibility conditions in this policy. Refunds are given for:
        </p>
        <ul>
          <li>verified duplicate payments;</li>
          <li>failed payments where money is deducted but the plan is not activated; and</li>
          <li>service failures that prevent you from using the services you purchased.</li>
        </ul>
        <p>All refunds are subject to verification and applicable law.</p>
      </>
    ),
  },
  {
    id: "change-of-mind",
    title: "Change of mind",
    content: (
      <p>
        If you change your mind, a refund is available only if the purchased service has not been used and you ask
        within the {policy.refundRequestWindow} window. Such requests are subject to verification and applicable law.
        Service failures are handled separately.
      </p>
    ),
  },
  {
    id: "exclusions",
    title: "When refunds are not given",
    content: (
      <ul>
        <li>A single job posting or featured job promotion once it is live.</li>
        <li>
          Partial or pro-rata refunds on monthly or annual plans after the {policy.refundRequestWindow} refund window.
        </li>
        <li>
          Misuse of free or paid plans, such as fake jobs, multiple accounts or misleading posts. This leads to account
          suspension without refund.
        </li>
      </ul>
    ),
  },
  {
    id: "failed-payments",
    title: "Failed payments",
    content: (
      <>
        <p>
          If money was debited from your account but your plan was not activated, you are entitled to a refund. For
          failed payments, Razorpay or your bank normally reverses the amount automatically to your original payment
          method; the time this takes depends on your bank.
        </p>
        <p>
          If the amount has not been reversed, contact us with your Razorpay payment ID and the transaction date.
        </p>
      </>
    ),
  },
  {
    id: "duplicate-payments",
    title: "Duplicate payments",
    content: (
      <p>
        If you were charged twice for the same purchase, send us both payment IDs. After we verify the duplicate
        charge, we will refund the extra amount to the original payment method.
      </p>
    ),
  },
  {
    id: "how-to-request",
    title: "How to request a refund",
    content: (
      <>
        <p>
          Email us at <SupportEmail /> with:
        </p>
        <ul>
          <li>your registered mobile number and name;</li>
          <li>the Razorpay payment ID (shown on your payment confirmation);</li>
          <li>the payment date and amount; and</li>
          <li>the reason for your request.</li>
        </ul>
      </>
    ),
  },
  {
    id: "processing",
    title: "Refund processing",
    content: (
      <ul>
        <li>We review each request and tell you the outcome.</li>
        <li>
          Approved refunds are processed through Razorpay to the original payment method within{" "}
          <strong>{policy.refundProcessingTime}</strong> from the date of approval.
        </li>
        <li>Your bank or card issuer may take additional time to show the amount in your account.</li>
      </ul>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>For any cancellation or refund question:</p>
        <ContactBlock />
      </>
    ),
  },
];

const RefundPolicy = () => {
  const seo = pageSeo.refund;
  return (
    <PageLayout
      title="Refund & Cancellation Policy"
      eyebrow="Legal"
      description="How to cancel an IndianMaster plan, when refunds apply, and how failed or duplicate payments are handled."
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

export default RefundPolicy;
