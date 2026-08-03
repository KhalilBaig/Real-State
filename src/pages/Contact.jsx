import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";

const offices = [
  { city: "Beverly Hills", address: "9401 Wilshire Blvd, Suite 900", phone: "(310) 555-0142" },
  { city: "Miami", address: "1450 Brickell Ave, Suite 2100", phone: "(305) 555-0118" },
  { city: "Aspen", address: "205 S Galena St", phone: "(970) 555-0173" },
  { city: "New York", address: "590 Madison Ave, 21st Floor", phone: "(212) 555-0196" },
];

export default function Contact() {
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
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Speak with a founding partner directly"
        description="Every inquiry is reviewed personally — there is no call center and no automated routing. Expect a response within one business day."
      />

      <section className="py-20 md:py-28">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">
          <div>
            <SectionHeading eyebrow="Inquiry" title="Tell us what you're working on" />

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10 flex items-start gap-4 border border-brass/30 bg-brass/5 p-7"
                >
                  <HiOutlineCheckCircle className="text-brass-dark shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-display text-xl text-ink">Message received</p>
                    <p className="text-sm text-charcoal/65 mt-2 leading-relaxed">
                      Thank you for reaching out. A partner will be in touch
                      within one business day, usually sooner.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-10 space-y-7"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="eyebrow block mb-2">Full Name</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-line py-3 text-sm focus:outline-none focus:border-brass"
                        {...register("name", { required: true })}
                      />
                      {errors.name && <p className="text-xs text-red-500/80 mt-1">Name is required.</p>}
                    </div>
                    <div>
                      <label className="eyebrow block mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full bg-transparent border-b border-line py-3 text-sm focus:outline-none focus:border-brass"
                        {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
                      />
                      {errors.email && <p className="text-xs text-red-500/80 mt-1">Valid email required.</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="eyebrow block mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full bg-transparent border-b border-line py-3 text-sm focus:outline-none focus:border-brass"
                        {...register("phone", { required: true })}
                      />
                      {errors.phone && <p className="text-xs text-red-500/80 mt-1">Phone is required.</p>}
                    </div>
                    <div>
                      <label className="eyebrow block mb-2">I am a...</label>
                      <select
                        className="w-full bg-transparent border-b border-line py-3 text-sm focus:outline-none focus:border-brass"
                        {...register("role")}
                      >
                        <option>Prospective buyer</option>
                        <option>Prospective seller</option>
                        <option>Agent / referral partner</option>
                        <option>Press inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="eyebrow block mb-2">How can we help?</label>
                    <textarea
                      rows={5}
                      className="w-full bg-transparent border-b border-line py-3 text-sm focus:outline-none focus:border-brass resize-none"
                      placeholder="Tell us about the property, timeline, or market you're focused on..."
                      {...register("message", { required: true })}
                    />
                    {errors.message && <p className="text-xs text-red-500/80 mt-1">Please add a short message.</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-ink text-stone-100 px-9 py-4 text-[13px] uppercase tracking-wide hover:bg-brass hover:text-ink transition-colors disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <p className="eyebrow mb-2">Our Offices</p>
            {offices.map((o) => (
              <div key={o.city} className="border border-line p-6 bg-stone-100">
                <p className="font-display text-lg text-ink">{o.city}</p>
                <div className="mt-4 space-y-2 text-sm text-charcoal/65">
                  <p className="flex items-start gap-2"><HiOutlineMapPin className="text-brass shrink-0 mt-0.5" /> {o.address}</p>
                  <p className="flex items-center gap-2"><HiOutlinePhone className="text-brass shrink-0" /> {o.phone}</p>
                </div>
              </div>
            ))}
            <div className="border border-line p-6 bg-ink text-stone-100">
              <p className="flex items-center gap-2 text-sm"><HiOutlineEnvelope className="text-brass-light" /> hello@sterlingrowe.example</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
