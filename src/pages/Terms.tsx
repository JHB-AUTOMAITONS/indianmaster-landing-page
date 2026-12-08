import { Link } from "react-router-dom";
import LegalDocument, { type LegalSectionData } from "@/components/layout/LegalDocument";
import { ContactBlock, GrievanceOfficer, LastUpdated, LegalEntity } from "@/components/layout/LegalBits";
import PageLayout from "@/components/layout/PageLayout";
import { business, policy, SITE_URL } from "@/config/business";
import { pageSeo } from "@/config/seo";

const sections: LegalSectionData[] = [
  {
    id: "acceptance",
    title: "Acceptance of these Terms",
    content: (
      <>
        <p>
          These Terms &amp; Conditions ("Terms") govern your access to and use of the IndianMaster website at{" "}
          <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a> and the IndianMaster mobile application
          (together, the "Services"), operated by <LegalEntity /> ("IndianMaster", "we", "us" or "our").
        </p>
        <p>
          By creating an account, submitting a form, purchasing a plan or otherwise using the Services, you agree to
          these Terms and to our <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not
          use the Services.
        </p>
      </>
    ),
  },
  {
    id: "the-service",
    title: "About the Services",
    content: (
      <>
        <p>
          IndianMaster is a recruitment platform dedicated to the food and hospitality industry. It connects hotels,
          restaurants, bakeries, cafés and other hospitality businesses ("Employers") with skilled and unskilled
          workers ("Job Seekers"). Job Seekers register and use the app free of charge; Employers pay for paid services.
        </p>
        <p>
          IndianMaster is a platform only. We are not the employer of any Job Seeker, we are not a party to any
          employment arrangement between an Employer and a Job Seeker, and we do not guarantee that any listing will
          be filled or that any Job Seeker will be hired.
        </p>
      </>
    ),
  },
  {
    id: "eligibility-accounts",
    title: "Eligibility and accounts",
    content: (
      <ul>
        <li>You must be at least 18 years old and legally able to enter into a binding contract to use the Services.</li>
        <li>You must provide accurate, current and complete information and keep it up to date.</li>
        <li>
          You are responsible for keeping your login credentials and any one-time passwords confidential, and for all
          activity under your account.
        </li>
        <li>Please tell us immediately if you suspect unauthorised use of your account.</li>
        <li>
          You can register yourself in the app, and our administrators can also create accounts and assist with
          registration.
        </li>
      </ul>
    ),
  },
  {
    id: "employer-obligations",
    title: "Employer responsibilities",
    content: (
      <ul>
        <li>Post only genuine job requirements with accurate role, location, wage and working-condition details.</li>
        <li>
          Comply with all applicable laws, including labour, wage, workplace safety and anti-discrimination laws, in
          every hiring decision and employment relationship.
        </li>
        <li>Do not ask Job Seekers for any payment, deposit or fee in exchange for a job.</li>
        <li>Use Job Seeker information only for the purpose of recruitment through IndianMaster.</li>
      </ul>
    ),
  },
  {
    id: "job-seeker-obligations",
    title: "Job Seeker responsibilities",
    content: (
      <ul>
        <li>Provide truthful information about your identity, skills, experience and availability.</li>
        <li>Apply only for roles you genuinely intend to take up.</li>
        <li>
          Use your own judgement when dealing with Employers. Report any Employer who asks you for money or behaves
          inappropriately.
        </li>
      </ul>
    ),
  },
  {
    id: "prohibited-conduct",
    title: "Prohibited conduct",
    content: (
      <>
        <p>You must not:</p>
        <ul>
          <li>post false, misleading, offensive, discriminatory or unlawful content;</li>
          <li>impersonate any person or business, or create accounts for others without authorisation;</li>
          <li>scrape, copy or harvest data from the Services, or use the Services to send spam;</li>
          <li>interfere with, disrupt or attempt to gain unauthorised access to the Services or other accounts;</li>
          <li>use the Services for any purpose that is illegal or not permitted by these Terms.</li>
        </ul>
        <p>
          Misuse of free or paid plans, such as posting fake jobs, creating multiple accounts or publishing misleading
          posts, leads to account suspension without refund.
        </p>
      </>
    ),
  },
  {
    id: "plans-payments",
    title: "Paid plans and payments",
    content: (
      <>
        <p>
          Some features are available only on paid plans. Current plans, prices (in Indian Rupees) and inclusions are
          shown on our <Link to="/pricing">Pricing</Link> page and at checkout.
        </p>
        <ul>
          <li>
            Payments are processed by our payment partner, Razorpay. Your payment is also subject to Razorpay's terms.
            We do not receive or store your full card, UPI PIN or net-banking credentials.
          </li>
          <li>GST is charged on top of all listed prices.</li>
          <li>
            Plans do not renew automatically. A reminder is sent {policy.renewalReminder} before expiry. On expiry, paid
            features stop and live job posts are paused until you buy the plan again.
          </li>
          <li>
            Job posts are subject to the <Link to="/pricing#job-posting-rules">job posting rules</Link>.
          </li>
          <li>
            Cancellations and refunds are governed by our{" "}
            <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>.
          </li>
          <li>
            Paid plans are delivered digitally as described in our{" "}
            <Link to="/delivery-policy">Shipping / Service Delivery Policy</Link>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "content-ip",
    title: "Your content and our intellectual property",
    content: (
      <>
        <p>
          You keep ownership of the content you submit, such as profiles and job listings. You grant IndianMaster a
          non-exclusive, royalty-free licence to host, display and share that content within the Services for the
          purpose of operating the platform.
        </p>
        <p>
          The IndianMaster name, logo, website, app, design and software are owned by or licensed to IndianMaster and
          may not be copied, modified or used without our written permission.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-party services",
    content: (
      <p>
        The Services rely on third parties such as Razorpay (payments), Google (form processing and fonts) and the
        Google Play and Apple App Store (app distribution). Your use of those services is also governed by their own
        terms and privacy policies. We are not responsible for third-party services we do not control.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <p>
        The Services are provided on an "as is" and "as available" basis. While we work to keep the platform reliable
        and listings genuine, we do not guarantee the accuracy of information supplied by users, the suitability of
        any Employer or Job Seeker, or that the Services will be uninterrupted or error-free. Employers and Job
        Seekers are responsible for their own checks before entering into any arrangement.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the maximum extent permitted by applicable law, IndianMaster shall not be liable for any indirect,
        incidental, special or consequential loss, or for any loss arising from interactions, agreements or disputes
        between Employers and Job Seekers. Nothing in these Terms limits liability that cannot be limited under
        applicable law.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    content: (
      <>
        <p>
          You may stop using the Services at any time. You can delete your account inside the app or request deletion
          through our <Link to="/delete-account">Account Deletion</Link> page.
        </p>
        <p>
          We may suspend or terminate access for any user who breaches these Terms, misuses the platform or where
          required by law.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and jurisdiction",
    content: (
      <p>
        These Terms are governed by the laws of India. Subject to applicable law, courts at {business.jurisdiction}{" "}
        shall have exclusive jurisdiction over any dispute arising out of or in connection with these Terms or the
        Services.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    content: (
      <p>
        We may update these Terms from time to time. The "Last updated" date at the top of this page shows when they
        were last changed. Continued use of the Services after an update means you accept the revised Terms.
      </p>
    ),
  },
  {
    id: "contact-grievance",
    title: "Contact and grievance redressal",
    content: (
      <>
        <p>For questions about these Terms, contact us:</p>
        <ContactBlock />
        <h3>Grievance Officer</h3>
        <p>In accordance with the Information Technology Act, 2000 and the rules made under it:</p>
        <GrievanceOfficer />
      </>
    ),
  },
];

const Terms = () => {
  const seo = pageSeo.terms;
  return (
    <PageLayout
      title="Terms & Conditions"
      eyebrow="Legal"
      description="The rules for using the IndianMaster website and mobile app as an employer or job seeker."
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

export default Terms;
