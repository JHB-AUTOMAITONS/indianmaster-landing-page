import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "@/config/business";

const footerColumns = [
  {
    heading: "Company",
    links: [
      { label: "Home / About Us", to: "/" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    heading: "Quick Links",
    links: [{ label: "Pricing", to: "/pricing" }],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Refund & Cancellation Policy", to: "/refund-policy" },
      { label: "Shipping / Service Delivery Policy", to: "/delivery-policy" },
      { label: "Account Deletion", to: "/delete-account" },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="container mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src="/indian%20master%20logo.png" alt="IndianMaster Logo" className="h-10 sm:h-12 w-auto opacity-90" />
              <span className="font-display text-xl font-bold text-foreground">
                Indian<span className="text-gradient-gold">Master</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-muted-foreground">
              Connecting restaurants with skilled food and hospitality staff, and helping workers find the right jobs.
            </p>
            <ul className="mt-4 space-y-2 font-body text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2 hover:text-foreground">
                  <Mail size={14} /> {business.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${business.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Phone size={14} /> {business.phone}
                </a>
              </li>
            </ul>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-foreground">{col.heading}</p>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-5 sm:flex-row">
          <p className="font-body text-xs text-muted-foreground">
            © {year} IndianMaster · {business.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal shortcuts" className="flex gap-4 font-body text-xs text-muted-foreground">
            <Link to="/terms" className="hover:text-primary">Terms</Link>
            <Link to="/privacy-policy" className="hover:text-primary">Privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
