import { useForm } from "react-hook-form";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";

export default function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = () => {
    setSubscribed(true);
    reset();
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-ink text-stone-100">
      <div className="container-lux py-20 grid grid-cols-1 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr] gap-14">
        <div>
          <Logo />
          <p className="mt-6 text-sm leading-relaxed text-stone-100/60 max-w-xs">
            Representing the market's most distinctive properties since 2011 —
            a private brokerage built for buyers and sellers who value
            discretion as much as results.
          </p>
          <div className="flex items-center gap-4 mt-8">
            {[FaInstagram, FaLinkedinIn, FaXTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-9 w-9 flex items-center justify-center rounded-full border border-stone-100/15 text-stone-100/70 hover:border-brass hover:text-brass-light transition-colors duration-300"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-3 text-sm text-stone-100/70">
            <li><Link to="/properties" className="hover:text-brass-light transition-colors">All Properties</Link></li>
            <li><Link to="/agents" className="hover:text-brass-light transition-colors">Our Agents</Link></li>
            <li><Link to="/insights" className="hover:text-brass-light transition-colors">Market Insights</Link></li>
            <li><Link to="/about" className="hover:text-brass-light transition-colors">About the Firm</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-stone-100/70">
            <li className="flex items-center gap-2">
              <HiOutlinePhone className="text-brass shrink-0" /> (800) 555-0134
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineEnvelope className="text-brass shrink-0" /> hello@sterlingrowe.example
            </li>
            <li className="flex items-start gap-2">
              <HiOutlineMapPin className="text-brass shrink-0 mt-0.5" />
              9401 Wilshire Blvd, Suite 900<br />Beverly Hills, CA 90212
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Market Notes</p>
          <p className="text-sm text-stone-100/60 mb-4">
            A quiet, occasional dispatch on trophy inventory — no more than
            twice a month.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex border-b border-stone-100/25 focus-within:border-brass transition-colors">
              <input
                type="email"
                placeholder="Email address"
                className="bg-transparent flex-1 py-3 text-sm placeholder:text-stone-100/40 focus:outline-none"
                {...register("email", {
                  required: true,
                  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                })}
              />
              <button
                type="submit"
                className="text-[12px] uppercase tracking-wide text-brass-light py-3 shrink-0"
              >
                Subscribe
              </button>
            </div>
            <div className="h-5 mt-2">
              {errors.email && (
                <p className="text-xs text-red-400/80">A valid email is required.</p>
              )}
              {subscribed && (
                <p className="text-xs text-brass-light">You're on the list — welcome.</p>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="border-t border-stone-100/10">
        <div className="container-lux py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-100/45">
          <p>&copy; {new Date().getFullYear()} Sterling &amp; Rowe Private Brokerage. All rights reserved.</p>
          <p>Equal Housing Opportunity &middot; Frontend demonstration build</p>
        </div>
      </div>
    </footer>
  );
}
