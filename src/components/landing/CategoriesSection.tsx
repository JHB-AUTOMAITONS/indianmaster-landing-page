import { motion } from "framer-motion";
import { ChefHat, UtensilsCrossed, Soup, SprayCan, Truck, UserCog } from "lucide-react";

const categories = [
  { icon: ChefHat, title: "Chef", desc: "Expert cooks for all cuisines" },
  { icon: UtensilsCrossed, title: "Waiter", desc: "Professional table service" },
  { icon: Soup, title: "Kitchen Helper", desc: "Efficient kitchen support" },
  { icon: SprayCan, title: "Cleaning Staff", desc: "Hygiene & cleanliness" },
  { icon: Truck, title: "Delivery Staff", desc: "Fast & reliable delivery" },
  { icon: UserCog, title: "Manager", desc: "Experienced leadership" },
];

const CategoriesSection = () => {
  return (
    <section className="py-14 lg:py-16 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
            Worker Categories
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Find the <span className="text-gradient-gold">Right Talent</span>
          </h2>
          <p className="mt-3 font-body text-muted-foreground max-w-md mx-auto">
            Browse skilled hospitality professionals across all restaurant roles
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:border-accent/30 hover:shadow-elevated hover:bg-white/60 backdrop-blur-sm"
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3.5 transition-all duration-300 group-hover:bg-primary group-hover:shadow-md group-hover:-translate-y-1">
                <cat.icon className="h-7 w-7 text-primary transition-colors duration-300 group-hover:text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {cat.title}
              </h3>
              <p className="mt-2 font-body text-sm text-muted-foreground">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
