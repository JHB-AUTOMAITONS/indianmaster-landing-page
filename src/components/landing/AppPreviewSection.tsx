import { motion } from "framer-motion";
import appMockup from "@/assets/app-mockup.png";
import appMockup2 from "@/assets/app-mockup-2.png";
import appMockup3 from "@/assets/app-mockup-34.png";

const AppPreviewSection = () => {
  return (
    <section className="py-14 lg:py-16 bg-card overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
            App Preview
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Experience <span className="text-gradient-gold">IndianMaster</span>
          </h2>
          <p className="mt-3 font-body text-muted-foreground">
            A beautiful, intuitive mobile experience for both restaurants and workers
          </p>
        </motion.div>

        <div className="-mt-4 -mb-8 flex items-center justify-center gap-6 sm:gap-10 lg:-mt-8 lg:-mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -5 }}
            whileInView={{ opacity: 1, x: 0, rotate: -5 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="hidden sm:block"
          >
            <motion.img
              src={appMockup2}
              alt="Worker Profile Screen"
              className="w-56 sm:w-64 lg:w-80 rounded-3xl mix-blend-multiply"
              style={{ filter: "contrast(1.05)" }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.img
              src={appMockup}
              alt="Job Listings Screen"
              className="w-72 sm:w-80 lg:w-[26rem] rounded-3xl mix-blend-multiply"
              style={{ filter: "contrast(1.05)" }}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 5 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="hidden sm:block"
          >
            <motion.img
              src={appMockup3}
              alt="Hiring Dashboard Screen"
              className="w-56 sm:w-64 lg:w-80 rounded-3xl mix-blend-multiply"
              style={{ filter: "contrast(1.05)" }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppPreviewSection;
