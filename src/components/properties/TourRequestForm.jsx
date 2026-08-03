import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCheckCircle } from "react-icons/hi2";

export default function TourRequestForm({ propertyTitle }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
  };

  return (
    <div className="bg-ink text-stone-100 p-8">
      <p className="eyebrow mb-3">Request Access</p>
      <h3 className="font-display text-2xl leading-snug">
        Arrange a private tour
      </h3>
      <p className="text-sm text-stone-100/60 mt-3 leading-relaxed">
        Showings for {propertyTitle} are arranged individually. A partner will
        confirm availability within one business day.
      </p>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex items-start gap-3 border border-brass/40 bg-brass/10 p-5"
          >
            <HiOutlineCheckCircle className="text-brass-light shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-stone-100/85">
              Request received. A member of our team will reach out shortly to
              confirm timing.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            <div>
              <input
                type="text"
                placeholder="Full name"
                className="w-full bg-transparent border-b border-stone-100/25 py-3 text-sm placeholder:text-stone-100/40 focus:outline-none focus:border-brass"
                {...register("name", { required: true })}
              />
              {errors.name && <p className="text-xs text-red-400/80 mt-1">Your name is required.</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-transparent border-b border-stone-100/25 py-3 text-sm placeholder:text-stone-100/40 focus:outline-none focus:border-brass"
                  {...register("email", {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  })}
                />
                {errors.email && <p className="text-xs text-red-400/80 mt-1">Valid email required.</p>}
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full bg-transparent border-b border-stone-100/25 py-3 text-sm placeholder:text-stone-100/40 focus:outline-none focus:border-brass"
                  {...register("phone", { required: true })}
                />
                {errors.phone && <p className="text-xs text-red-400/80 mt-1">Phone required.</p>}
              </div>
            </div>
            <div>
              <textarea
                rows={3}
                placeholder="Preferred dates or times (optional)"
                className="w-full bg-transparent border-b border-stone-100/25 py-3 text-sm placeholder:text-stone-100/40 focus:outline-none focus:border-brass resize-none"
                {...register("notes")}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brass text-ink py-4 text-[13px] uppercase tracking-wide font-medium hover:bg-brass-light transition-colors disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Request Private Tour"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
