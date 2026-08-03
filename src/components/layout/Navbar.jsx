import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import Logo from "./Logo";
import Button from "../common/Button";

const links = [
  { to: "/properties", label: "Properties" },
  { to: "/agents", label: "Agents" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ink/95 backdrop-blur-md border-b border-stone-100/10 py-4"
          : "bg-transparent py-7"
      }`}
    >
      <nav className="container-lux flex items-center justify-between">
        <Link to="/" aria-label="Sterling & Rowe home">
          <Logo />
        </Link>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-[13px] tracking-wide uppercase font-medium transition-colors duration-300 pb-1 border-b ${
                    isActive
                      ? "text-brass-light border-brass-light"
                      : "text-stone-100/80 border-transparent hover:text-stone-100"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button to="/contact" variant="light" icon={false}>
            Private Consultation
          </Button>
        </div>

        <button
          className="lg:hidden text-stone-100 text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <HiOutlineXMark /> : <HiOutlineBars3 />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-stone-100/10 bg-ink"
          >
            <ul className="container-lux flex flex-col gap-1 py-6">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `block py-3 text-lg font-display ${
                        isActive ? "text-brass-light" : "text-stone-100"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-4">
                <Button to="/contact" variant="light" icon={false} className="w-full justify-center">
                  Private Consultation
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
