import { Crown } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <img src="/indian%20master%20logo.png" alt="IndianMaster Logo" className="h-10 sm:h-12 w-auto opacity-90" />
            <span className="font-display text-xl font-bold text-foreground">
              Indian<span className="text-gradient-gold">Master</span>
            </span>
          </div>
          <p className="font-body text-xs text-muted-foreground">
            © 2026 IndianMaster. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
