import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";

const base =
  "inline-flex items-center gap-2 font-body text-[13px] font-medium tracking-wide uppercase transition-all duration-300 group";

const variants = {
  primary:
    "bg-ink text-stone-100 px-7 py-4 hover:bg-brass hover:text-ink",
  outline:
    "border border-ink/25 text-ink px-7 py-4 hover:border-brass hover:bg-ink hover:text-stone-100",
  ghost: "text-ink px-0 py-1 border-b border-ink/30 hover:border-brass",
  light:
    "bg-stone-100 text-ink px-7 py-4 hover:bg-brass hover:text-ink",
};

export default function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  icon = true,
  className = "",
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <HiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
