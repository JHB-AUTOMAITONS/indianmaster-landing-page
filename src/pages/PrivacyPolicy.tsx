import { Link } from "react-router-dom";
import LegalDocument, { type LegalSectionData } from "@/components/layout/LegalDocument";
import { ContactBlock, GrievanceOfficer, LastUpdated, LegalEntity } from "@/components/layout/LegalBits";
import PageLayout from "@/components/layout/PageLayout";
import { policy, SITE_URL } from "@/config/business";
import { pageSeo } from "@/config/seo";

const sections: LegalSectionData[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <p>
        The IndianMaster website ({SITE_URL.replace("https://", "")}) and mobile application (the "Services") are
        operated by <LegalEntity />. For the purposes of the Digital Personal Data Protection Act, 2023 and the
        Information Technology Act, 2000, we are responsible for the personal data described in this Privacy Policy.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Personal data we collect",
    content: (
      <>
        <h3>Information you give us on this website</h3>
        <ul>
          <li>
            <strong>Restaurant access requests and quick enquiries:</strong> owner name, restaurant name, mobile
            number and email address.
          </li>
          <li>
            <strong>Job applications ("Find Job"):</strong> full name, mobile number, email address and city.
          </li>
          <li>
            <strong>Account deletion requests:</strong> name, registered mobile number, email address, account type
            and (optionally) your reason for leaving.
          </li>
        </ul>

        <h3>Information you give us in the IndianMaster app</h3>
        <ul>
          <li>
            Account details such as your name, mobile number and email address. You can register yourself in the app,
            and our administrators can also create accounts and assist with registration.
          </li>
          <li>
            Profile details, such as your role, skills, work experience and city (Job Seekers), or business name,
            location and hiring requirements (Employers).
          </li>
          <li>Profile photos, documents and resumes you upload.</li>
          <li>Job listings, applications, ratings and reviews you create on the platform.</li>
          <li>Your location, if you allow it, while the app is open.</li>
        </ul>

        <h3>Payment information</h3>
        <p>
          When you buy a paid plan, payment is handled by Razorpay. We receive transaction details such as the
          payment ID, amount, date, status and payment method type. We do not receive or store your full card
          number, CVV, UPI PIN or net-banking password.
        </p>

        <h3>Technical information</h3>
        <p>
          Like most online services, our hosting and service providers automatically process technical data such as
          IP address, browser or device type, operating system and access times, to deliver and secure the Services.
        </p>

        <h3>App permissions</h3>
        <ul>
          <li>
            <strong>Camera:</strong> to capture profile photos and documents.
          </li>
          <li>
            <strong>Location:</strong> to find nearby jobs and candidates. Used only while the app is open.
          </li>
          <li>
            <strong>Photos / Gallery:</strong> to upload profile photos and resumes.
          </li>
          <li>
            <strong>Notifications:</strong> for job alerts, application updates and recruitment notifications.
          </li>
        </ul>
        <p>
          Each permission is requested only when the related feature is used, with a clear explanation. The app does
          not request access to your contacts.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    content: (
      <ul>
        <li>To create and manage your account and verify your identity.</li>
        <li>To match Employers with suitable Job Seekers and show relevant jobs and candidates.</li>
        <li>To respond to access requests, enquiries and support requests.</li>
        <li>To process payments, activate paid plans, issue receipts and handle refunds.</li>
        <li>To send service messages about your account, applications, payments and policy changes.</li>
        <li>To keep the Services safe, prevent fraud and misuse, and comply with legal obligations.</li>
        <li>To understand how the Services are used so we can improve them.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "Basis for processing",
    content: (
      <p>
        We process personal data with your consent, which you give when you submit a form, create an account or use
        a feature, and for other lawful purposes permitted by applicable law, such as complying with legal
        obligations. You can withdraw consent at any time (see "Your rights" below). Withdrawing consent may mean we
        can no longer provide some or all of the Services.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "How we share data",
    content: (
      <>
        <p>
          <strong>We do not sell your personal data.</strong> We share it only as follows:
        </p>
        <ul>
          <li>
            <strong>Between platform users:</strong> relevant profile and application details are shared between
            Employers and Job Seekers so they can connect for hiring.
          </li>
          <li>
            <strong>Razorpay:</strong> to process payments and refunds (see the next section).
          </li>
          <li>
            <strong>Google:</strong> website form submissions are processed using Google Apps Script and stored in
            Google Workspace; website fonts are served by Google Fonts, which receives your IP address.
          </li>
          <li>
            <strong>Hosting and app distribution:</strong> our website hosting provider, and Google Play and the Apple
            App Store for distributing the app.
          </li>
          <li>
            <strong>Legal requirements:</strong> government or law-enforcement authorities where required by law, or
            to protect the rights, property or safety of IndianMaster, our users or the public.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "razorpay",
    title: "Payment processing by Razorpay",
    content: (
      <p>
        Payments for paid plans are processed by Razorpay Software Private Limited, an RBI-authorised payment
        aggregator. Your card, UPI and bank details are entered directly with Razorpay and are handled under
        Razorpay's own security standards and privacy policy, available at{" "}
        <a href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer">
          razorpay.com/privacy
        </a>
        . We keep only the transaction records needed for receipts, refunds, accounting and legal compliance.
      </p>
    ),
  },
  {
    id: "storage-security",
    title: "Data storage and security",
    content: (
      <p>
        Your data is stored with our service providers, including Google. We use reasonable security practices to
        protect personal data from unauthorised access, alteration, disclosure or loss, including HTTPS encryption
        for this website and access controls on stored data. No method of transmission or storage is completely
        secure, so we cannot guarantee absolute security. If a personal data breach occurs, we will notify affected
        users and authorities as required by law.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    content: (
      <>
        <ul>
          <li>We keep account and profile data for as long as your account is active.</li>
          <li>
            When you ask us to delete your account, we do so within {policy.deletionProcessingTime} of verifying a
            valid request, subject to legal data-retention requirements.
          </li>
          <li>
            <strong>Payment records, invoices and transaction history</strong> are kept for{" "}
            {policy.financialRecordRetention} for tax and accounting compliance and dispute resolution.
          </li>
          <li>
            <strong>Security and fraud-prevention logs</strong> are kept for {policy.securityLogRetention} for platform
            security.
          </li>
          <li>Other personal information is deleted or anonymised, subject to applicable law.</li>
        </ul>
      </>
    ),
  },
  {
    id: "deletion",
    title: "Account and data deletion",
    content: (
      <p>
        You can delete your IndianMaster account directly inside the app. You can also request deletion without logging
        in from our <Link to="/delete-account">Account Deletion</Link> page, which explains how we verify requests,
        what is deleted, what is retained and how long it takes.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Subject to applicable law, you have the right to:</p>
        <ul>
          <li>access a summary of the personal data we hold about you;</li>
          <li>correct, complete or update inaccurate or incomplete data;</li>
          <li>have your personal data erased;</li>
          <li>withdraw consent you have given us;</li>
          <li>nominate another person to exercise your rights in the event of death or incapacity;</li>
          <li>raise a grievance with us and, if unresolved, with the Data Protection Board of India.</li>
        </ul>
        <p>
          To exercise these rights, contact us using the details below. We acknowledge requests within{" "}
          {policy.privacyAcknowledgement} and give a response or status update within {policy.privacyResponse}.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <p>
        The Services are intended only for people aged 18 and over. We do not knowingly collect personal data from
        children. If you believe a child has provided us with personal data, please contact us so we can delete it.
      </p>
    ),
  },
  {
    id: "app-store-disclosures",
    title: "Google Play and Apple App Store disclosures",
    content: (
      <ul>
        <li>
          This Privacy Policy applies to the IndianMaster apps distributed through Google Play and the Apple App
          Store, as well as to this website.
        </li>
        <li>
          The data types, purposes and sharing described in this policy are the basis for our Google Play "Data
          safety" section and our App Store "App Privacy" details.
        </li>
        <li>We do not sell personal data and do not share it with data brokers.</li>
        <li>The app does not request access to your contacts.</li>
        <li>
          You can delete your account inside the app, or request deletion without logging in from{" "}
          <Link to="/delete-account">{SITE_URL.replace("https://", "")}/delete-account</Link>.
        </li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <p>
        This website does not use advertising or analytics cookies. Our hosting provider and Google Fonts may
        process technical data such as your IP address to deliver the site. If we add analytics or similar tools in
        future, we will update this policy first.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. The "Last updated" date shows the latest version. If we
        make significant changes, we will notify you through the Services or by other appropriate means.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and Grievance Officer",
    content: (
      <>
        <p>For privacy questions or requests, contact us:</p>
        <ContactBlock />
        <h3>Grievance Officer</h3>
        <GrievanceOfficer />
      </>
    ),
  },
];

const PrivacyPolicy = () => {
  const seo = pageSeo.privacy;
  return (
    <PageLayout
      title="Privacy Policy"
      eyebrow="Legal"
      description="How IndianMaster collects, uses, shares, stores and deletes your personal data, and the choices you have."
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

export default PrivacyPolicy;
