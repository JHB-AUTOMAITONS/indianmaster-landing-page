import { motion } from "framer-motion";
import { Search, Send, TrendingUp } from "lucide-react";

const perks = [
  { icon: Search, title: "Discover Jobs", desc: "Browse thousands of restaurant jobs near you, updated daily." },
  { icon: Send, title: "Apply Easily", desc: "One-tap applications. No complicated forms or long processes." },
  { icon: TrendingUp, title: "Grow Your Career", desc: "Build your profile, earn ratings, and advance in hospitality." },
];

const ForSeekersSection = () => {
  return (
    <section id="for-seekers" className="py-14 lg:py-16 gradient-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
            For Job Seekers
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Your Next <span className="text-gradient-gold">Restaurant Job</span> Awaits
          </h2>
          <p className="mt-3 font-body text-muted-foreground max-w-lg mx-auto">
            Whether you're a seasoned chef or starting your hospitality career, IndianMaster connects you with the right opportunities.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {perks.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-border bg-card p-6 text-center shadow-card transition-shadow hover:shadow-elevated"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl gradient-navy">
                <p.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-3 font-body text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForSeekersSection;
