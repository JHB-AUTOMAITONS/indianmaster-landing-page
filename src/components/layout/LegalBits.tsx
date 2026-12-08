import { Link } from "react-router-dom";
import { business, policy } from "@/config/business";

/** "Last updated: …" line shown in legal page headers. */
export const LastUpdated = () => (
  <p>
    <strong className="font-semibold text-foreground">Last updated:</strong> {policy.lastUpdated}
  </p>
);

/** Name of the legal entity operating IndianMaster. */
export const LegalEntity = () => <strong>{business.legalName}</strong>;

export const SupportEmail = () => <a href={`mailto:${business.email}`}>{business.email}</a>;

export const SupportPhone = () => <a href={`tel:${business.phone.replace(/\s+/g, "")}`}>{business.phone}</a>;

/** Standard contact block used at the end of each legal page. */
export const ContactBlock = () => (
  <>
    <ul>
      <li>
        Email: <SupportEmail />
      </li>
      <li>
        Phone: <SupportPhone />
      </li>
      <li>Support hours: {business.supportHours}</li>
      <li>
        Address: {business.legalName}, {business.address.join(", ")}
      </li>
    </ul>
    <p>
      You can also reach us through our <Link to="/contact">Contact Us</Link> page.
    </p>
  </>
);

/** Grievance Officer details (IT Rules, 2021 and DPDP Act, 2023). */
export const GrievanceOfficer = () => (
  <ul>
    <li>Name: {business.grievanceOfficer.name}</li>
    <li>
      Email: <a href={`mailto:${business.grievanceOfficer.email}`}>{business.grievanceOfficer.email}</a>
    </li>
  </ul>
);
