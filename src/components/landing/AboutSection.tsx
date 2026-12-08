import { motion } from "framer-motion";
import { Building2, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "@/config/business";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "Make hiring in the food and hospitality industry fast, simple and dependable — for restaurants and for the people who keep them running.",
  },
  {
    icon: Building2,
    title: "For Restaurants",
    desc: "Post requirements and find chefs, waiters, kitchen helpers, cleaning staff, delivery staff and managers in minutes, not weeks.",
  },
  {
    icon: Users,
    title: "For Workers",
    desc: "Discover food and hospitality jobs, apply easily and build a profile that helps you grow your career.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-14 lg:py-16 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">About Us</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
              About <span className="text-gradient-gold">IndianMaster</span>
            </h2>
            <p className="mt-5 font-body leading-relaxed text-muted-foreground">
              IndianMaster is an exclusive mobile recruitment platform dedicated to the Food and Hospitality Industry,
              connecting hotels, restaurants, bakeries, cafés and other hospitality businesses with skilled and
              unskilled job seekers.
            </p>
            <p className="mt-4 font-body leading-relaxed text-muted-foreground">
              Job seekers register and use the app free of charge. Employers can start on a free plan and upgrade as
              their hiring grows.
            </p>

            <div className="mt-6 rounded-xl border border-border bg-background/60 p-5 font-body text-sm text-muted-foreground">
              <p>
                IndianMaster is operated by <strong className="text-foreground">{business.legalName}</strong>.
              </p>
              <p className="mt-1">{business.address.join(", ")}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 gradient-gold rounded-xl px-6 py-3 font-body text-sm font-bold text-white shadow-gold transition-transform hover:scale-105"
              >
                View Pricing
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-background/50 px-6 py-3 font-body text-sm font-bold text-foreground transition-all hover:border-accent hover:bg-accent/10"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <p.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
