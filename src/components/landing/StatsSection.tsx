import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Building2, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Skilled Workers", color: "text-accent" },
  { icon: Building2, value: 2000, suffix: "+", label: "Partner Restaurants", color: "text-navy-light" },
  { icon: CheckCircle2, value: 5000, suffix: "+", label: "Jobs Filled", color: "text-gold-dark" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-foreground sm:text-5xl">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="relative py-14 lg:py-16 gradient-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Trusted by <span className="text-gradient-gold">Thousands</span>
          </h2>
          <p className="mt-3 font-body text-muted-foreground">
            Join the fastest-growing restaurant staffing network in India
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-2xl p-6 text-center shadow-card transition-transform hover:scale-105"
            >
              <stat.icon className={`mx-auto mb-3 h-9 w-9 ${stat.color}`} />
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 font-body text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
