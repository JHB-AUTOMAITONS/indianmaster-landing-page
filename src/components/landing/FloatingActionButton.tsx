import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send } from "lucide-react";

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Convert to URLSearchParams so Apps Script can read `e.parameter` perfectly
    const data = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      data.append(key, value.toString());
    }
    data.append("formType", "restaurant");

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
      setSubmitted(true); // show success on cors issues
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[99]">
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex h-16 w-16 items-center justify-center rounded-full gradient-gold shadow-elevated transition-shadow hover:shadow-gold backdrop-blur-md"
        >
          <MessageSquare className="h-7 w-7 text-white" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[100] w-[90vw] max-w-sm rounded-2xl border border-border/60 bg-white/80 p-6 shadow-elevated backdrop-blur-xl sm:w-96"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Quick Inquiry
                </h3>
                <p className="font-body text-xs text-muted-foreground mt-1">
                  We generally respond within 24 hours.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => setSubmitted(false), 300); // Reset after close animation
                }}
                className="rounded-full bg-accent/10 p-2 text-foreground transition-colors hover:bg-accent/20"
              >
                <X size={18} />
              </button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-10 text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Send className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Message Sent!
                </h3>
                <p className="mt-2 font-body text-sm text-muted-foreground">
                  Thank you. We will be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Owner Name
                  </label>
                  <input
                    required
                    type="text"
                    name="Owner Name"
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 backdrop-blur-sm"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Restaurant Name
                  </label>
                  <input
                    required
                    type="text"
                    name="Restaurant Name"
                    placeholder="Your restaurant name"
                    className="mt-1 w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 backdrop-blur-sm"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Mobile Number
                  </label>
                  <input
                    required
                    type="tel"
                    name="Mobile Number"
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 backdrop-blur-sm"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground">
                    Email ID
                  </label>
                  <input
                    required
                    type="email"
                    name="Email ID"
                    placeholder="you@restaurant.com"
                    className="mt-1 w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 backdrop-blur-sm"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full gradient-gold rounded-xl px-6 py-3 font-body text-sm font-bold text-white shadow-gold transition-shadow hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Request Access"}
                </motion.button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingActionButton;
