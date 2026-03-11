import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { useState } from "react";

interface FindJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FindJobModal = ({ isOpen, onClose }: FindJobModalProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      data.append(key, value.toString());
    }
    // Add form type to identify it's from find job
    data.append("formType", "jobseeker");

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbx4YogHHZz2IFOltvyn2CSu2CpLJO59OF1qeR1lwITdglfTl68nD6suq89nANocBoeY/exec",
        {
          method: "POST",
          body: data,
          mode: "no-cors",
        }
      );
      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("Error! ", error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white/90 p-8 shadow-elevated backdrop-blur-xl">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-accent/10 hover:text-foreground transition-colors"
                type="button"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Send className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Application Received!
                  </h3>
                  <p className="mt-2 font-body text-sm text-muted-foreground">
                    We'll contact you soon about job opportunities.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Find a <span className="text-gradient-gold">Job</span>
                    </h2>
                    <p className="font-body text-sm text-muted-foreground mt-1">
                      Fill in your details to get started.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="font-body text-sm font-medium text-foreground">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        name="Name"
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div>
                      <label className="font-body text-sm font-medium text-foreground">
                        Mobile Number
                      </label>
                      <input
                        required
                        type="tel"
                        name="Mobile"
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div>
                      <label className="font-body text-sm font-medium text-foreground">
                        Email ID
                      </label>
                      <input
                        required
                        type="email"
                        name="Email"
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div>
                      <label className="font-body text-sm font-medium text-foreground">
                        City
                      </label>
                      <input
                        required
                        type="text"
                        name="City"
                        placeholder="Your city"
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full gradient-gold rounded-xl px-6 py-3.5 font-body text-sm font-bold text-white shadow-gold transition-shadow hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FindJobModal;
