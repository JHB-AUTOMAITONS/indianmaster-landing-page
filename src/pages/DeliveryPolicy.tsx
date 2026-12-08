import { Link } from "react-router-dom";
import LegalDocument, { type LegalSectionData } from "@/components/layout/LegalDocument";
import { ContactBlock, LastUpdated, SupportEmail } from "@/components/layout/LegalBits";
import PageLayout from "@/components/layout/PageLayout";
import { policy } from "@/config/business";
import { pageSeo } from "@/config/seo";

const sections: LegalSectionData[] = [
  {
    id: "digital-service",
    title: "IndianMaster is a digital service",
    content: (
      <p>
        IndianMaster is an online digital service. Plans are delivered by online activation in the IndianMaster app.{" "}
        <strong>There is no physical delivery</strong>, so there are no shipping charges and no courier or delivery
        address is required.
      </p>
    ),
  },
  {
    id: "how-delivered",
    title: "How your plan is delivered",
    content: (
      <ol>
        <li>You choose a plan in the IndianMaster app and pay securely through Razorpay.</li>
        <li>Your payment is confirmed.</li>
        <li>The plan is activated online in the app on the account used to make the purchase.</li>
      </ol>
    ),
  },
  {
    id: "timeline",
    title: "Activation timeline and duration",
    content: (
      <>
        <p>
          Services are activated <strong>immediately</strong> after successful payment confirmation.
        </p>
        <ul>
          <li>Monthly and annual plans run for the period you purchased.</li>
          <li>A single job posting is live for 30 days.</li>
          <li>A featured job promotion gives top placement for 7 days.</li>
        </ul>
        <p>
          Plans do not renew automatically. A reminder is sent {policy.renewalReminder} before expiry. On expiry, paid
          features stop and live job posts are paused; they go live again when you renew. See the{" "}
          <Link to="/pricing#job-posting-rules">job posting rules</Link>.
        </p>
      </>
    ),
  },
  {
    id: "account-access",
    title: "Account access",
    content: (
      <ul>
        <li>Your plan is available when you log in to the IndianMaster account used for the purchase.</li>
        <li>Keep your login details secure.</li>
      </ul>
    ),
  },
  {
    id: "delays",
    title: "If your plan is not activated",
    content: (
      <>
        <p>
          If your payment succeeded but your plan is not active, contact us at <SupportEmail /> with your registered
          mobile number and Razorpay payment ID. Activation issues are resolved within{" "}
          <strong>{policy.activationIssueResolution}</strong> of receiving your complaint.
        </p>
        <p>
          Refunds for payments that did not activate a plan are described in our{" "}
          <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Support",
    content: <ContactBlock />,
  },
];

const DeliveryPolicy = () => {
  const seo = pageSeo.delivery;
  return (
    <PageLayout
      title="Shipping / Service Delivery Policy"
      eyebrow="Legal"
      description="IndianMaster is a digital service. Here is how and when paid plans are delivered to your account after payment."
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

export default DeliveryPolicy;
