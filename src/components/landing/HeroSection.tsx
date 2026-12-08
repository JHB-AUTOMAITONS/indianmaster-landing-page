import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Users } from "lucide-react";
import { useState } from "react";
import appMockup from "@/assets/app-mockup.png";
import chefIllustration from "@/assets/chef-illustration.png";
import FindJobModal from "./FindJobModal";

const HeroSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <section className="relative overflow-hidden gradient-hero pt-24 pb-12 lg:pt-28 lg:pb-16">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 h-96 w-96 rounded-full bg-gradient-to-br from-accent/20 to-primary/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 right-10 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tl from-primary/15 to-accent/5 blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse-primary" />
                <span className="font-body text-xs font-semibold tracking-wide text-accent-foreground uppercase">
                  India's #1 Exculusive Food and Hospitality Hiring  Platform
                </span>
              </motion.div>

              <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Hire skilled and unskilled{" "}
                <span className="text-gradient-gold">Food and Hospitality staff</span>{" "}
                in Minutes
              </h1>

              <p className="mt-5 max-w-lg font-body text-lg leading-relaxed text-muted-foreground">
                IndianMaster helps restaurants quickly find trusted chefs, waiters,
                and hospitality staff — While helping workers find the best Food and Hospitality jobs.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 gradient-gold rounded-xl px-8 py-4 font-body text-sm font-bold text-white shadow-gold transition-all hover:scale-105"
                >
                  <Users size={18} />
                  Hire Staff
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="group inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-background/50 backdrop-blur-sm px-8 py-4 font-body text-sm font-bold text-foreground transition-all hover:bg-accent/10 hover:border-accent hover:scale-105"
                >
                  <Briefcase size={18} />
                  Find Job
                </button>
              </div>

              {/* Mini stats */}
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">10K+</p>
                  <p className="font-body text-xs text-muted-foreground">Workers</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">2K+</p>
                  <p className="font-body text-xs text-muted-foreground">Restaurants</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">5K+</p>
                  <p className="font-body text-xs text-muted-foreground">Jobs Filled</p>
                </div>
              </div>
            </motion.div>

            {/* Right visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              {/* Phone mockup */}
              <motion.img
                src={appMockup}
                alt="IndianMaster App showing job listings"
                className="relative z-10 w-72 rounded-3xl mix-blend-multiply sm:w-80 lg:w-96"
                style={{ filter: "contrast(1.05)" }}
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating chef illustration */}
              <motion.img
                src={chefIllustration}
                alt="Chef cooking illustration"
                className="absolute -left-10 -bottom-6 z-20 w-48 drop-shadow-lg sm:w-56 lg:w-64 lg:-left-16"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />

              {/* Decorative ring */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full border border-accent/20 lg:h-[32rem] lg:w-[32rem]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full border border-accent/10 lg:h-[26rem] lg:w-[26rem]" />
            </motion.div>
          </div>
        </div>
      </section>
      <FindJobModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default HeroSection;
