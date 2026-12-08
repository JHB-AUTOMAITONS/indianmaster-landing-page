import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

type NavItem =
  | { label: string; section: string } // homepage section anchor
  | { label: string; to: string }; // standalone page route

const navLinks: NavItem[] = [
  { label: "About", section: "about" },
  { label: "How It Works", section: "how-it-works" },
  { label: "For Restaurants", section: "for-restaurants" },
  { label: "For Job Seekers", section: "for-seekers" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const linkClass = (active: boolean) =>
    cn(
      "font-body text-sm font-medium transition-colors hover:text-foreground",
      active ? "text-foreground" : "text-muted-foreground",
    );

  /**
   * Section links keep their original in-page anchor behaviour on the homepage,
   * and route back to the homepage section ("/#id") from any other page.
   */
  const renderLink = (item: NavItem, className: string, onClick?: () => void) => {
    if ("section" in item) {
      return isHome ? (
        <a key={item.label} href={`#${item.section}`} onClick={onClick} className={className}>
          {item.label}
        </a>
      ) : (
        <Link key={item.label} to={`/#${item.section}`} onClick={onClick} className={className}>
          {item.label}
        </Link>
      );
    }
    return (
      <Link
        key={item.label}
        to={item.to}
        onClick={onClick}
        aria-current={pathname === item.to ? "page" : undefined}
        className={className}
      >
        {item.label}
      </Link>
    );
  };

  const isActive = (item: NavItem) => "to" in item && pathname === item.to;
  const ctaHref = isHome ? "#contact" : "/#contact";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-card"
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-2">
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3"
        >
          <img src="/indian%20master%20logo.png" alt="IndianMaster Logo" className="h-14 w-auto object-contain" />
          <span className="font-display text-2xl font-bold text-foreground">
            Indian<span className="text-gradient-gold">Master</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navLinks.map((link) => renderLink(link, linkClass(isActive(link))))}
          {isHome ? (
            <a
              href={ctaHref}
              className="gradient-gold rounded-lg px-5 py-2.5 font-body text-sm font-semibold text-white shadow-gold transition-transform hover:scale-105"
            >
              Get Started
            </a>
          ) : (
            <Link
              to={ctaHref}
              className="gradient-gold rounded-lg px-5 py-2.5 font-body text-sm font-semibold text-white shadow-gold transition-transform hover:scale-105"
            >
              Get Started
            </Link>
          )}
        </div>

        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-border bg-card px-6 py-4 lg:hidden"
        >
          {navLinks.map((link) =>
            renderLink(
              link,
              cn("block py-3 font-body text-sm", isActive(link) ? "text-foreground font-medium" : "text-muted-foreground"),
              () => setOpen(false),
            ),
          )}
          {isHome ? (
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 block gradient-gold rounded-lg px-5 py-2.5 text-center font-body text-sm font-semibold text-white"
            >
              Get Started
            </a>
          ) : (
            <Link
              to={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 block gradient-gold rounded-lg px-5 py-2.5 text-center font-body text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
