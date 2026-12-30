import Link from "next/link";

const variants = {
  primary: "bg-brand-dark text-white hover:bg-brand-deep",
  gold: "bg-gold text-brand-deep hover:bg-gold-light",
  outline:
    "border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white",
  light: "border-2 border-white/50 text-white hover:bg-white/15",
};

type Props = {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  href?: string;
  type?: "button" | "submit";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  className = "",
}: Props) {
  const classes = `inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold whitespace-nowrap shadow-sm transition ${variants[variant]} ${className}`;

  return href ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
