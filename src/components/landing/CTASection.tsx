import { motion } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-14 lg:py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-cta px-8 py-12 text-center shadow-elevated lg:py-14 sm:px-16"
        >
          {/* Decorative elements */}
          <div className="absolute top-[-50px] left-[-50px] h-64 w-64 rounded-full bg-gradient-to-br from-accent/30 to-primary/10 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-50px] right-[-50px] h-80 w-80 rounded-full bg-gradient-to-tl from-primary/30 to-accent/10 blur-[100px] pointer-events-none" />

          <Crown className="mx-auto mb-4 h-10 w-10 text-accent" />

          <h2 className="relative z-10 font-display text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Build Your Perfect{" "}
            <span className="text-gradient-gold">Restaurant Team</span>{" "}
            Today
          </h2>

          <p className="relative z-10 mx-auto mt-4 max-w-lg font-body text-primary-foreground/70">
            Join thousands of restaurants already using IndianMaster to find and hire the best hospitality talent.
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative z-10 mt-7 inline-flex items-center gap-2 gradient-gold rounded-xl px-10 py-4 font-body text-sm font-bold text-white shadow-gold"
          >
            Get Started
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
