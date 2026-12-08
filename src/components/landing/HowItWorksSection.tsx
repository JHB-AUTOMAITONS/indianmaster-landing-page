import { motion } from "framer-motion";
import { FileText, UserCheck, Handshake } from "lucide-react";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Sector",
    desc: "Restaurant owners create a job listing in minutes with role details and requirements.",
  },
  {
    icon: UserCheck,
    step: "02",
    title: "Category",
    desc: "Skilled restaurant workers see your listing and apply instantly through the app.",
  },
  {
    icon: Handshake,
    step: "03",
    title: "Job role",
    desc: "Review profiles, ratings, and experience — then hire the perfect candidate.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-14 lg:py-16 gradient-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
            Simple Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
            If possible use <span className="text-gradient-gold">our app</span>
          </h2>
        </motion.div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Connection line */}
          <div className="absolute top-24 left-1/6 right-1/6 hidden h-0.5 bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 md:block" />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative text-center"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl gradient-gold shadow-gold">
                <s.icon className="h-9 w-9 text-white" />
              </div>
              <span className="font-display text-5xl font-bold text-accent/15">{s.step}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 font-body text-sm text-muted-foreground max-w-xs mx-auto">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
