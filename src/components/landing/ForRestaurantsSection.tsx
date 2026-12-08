import { motion } from "framer-motion";
import { ShieldCheck, Zap, Clock, Star } from "lucide-react";
import restaurantTeam from "@/assets/restaurant-team.png";

const benefits = [
  { icon: ShieldCheck, title: "Verified Workers", desc: "All workers are background-checked and verified for reliability." },
  { icon: Zap, title: "Fast Hiring", desc: "Fill positions in hours, not weeks. Speed up your recruitment." },
  { icon: Clock, title: "Save Time", desc: "No more endless interviews. Smart matching finds the right fit." },
  { icon: Star, title: "Reliable Staff", desc: "Access rated and reviewed workers with proven track records." },
];

const ForRestaurantsSection = () => {
  return (
    <section id="for-restaurants" className="py-14 lg:py-16 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
              For Restaurant Owners
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Build Your <span className="text-gradient-gold">Dream Team</span>
            </h2>
            <p className="mt-4 font-body text-muted-foreground max-w-md">
              Everything you need to hire and manage the best restaurant staff, all in one platform.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 rounded-lg bg-accent/10 p-3 h-fit">
                    <b.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold text-foreground">{b.title}</h4>
                    <p className="mt-1 font-body text-xs text-muted-foreground">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center lg:-my-10"
          >
            <img
              src={restaurantTeam}
              alt="Restaurant team working together"
              className="w-full max-w-md drop-shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ForRestaurantsSection;
