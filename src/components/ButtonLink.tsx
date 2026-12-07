import Link from "next/link";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "secondary" | "brand"; className?: string };

export function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  const styles = {
    primary: "bg-fg text-bg hover:bg-accent-text",
    secondary: "border border-fg text-fg hover:bg-fg hover:text-bg",
    // Dark text on logo orange: 5.6:1 contrast. For use on dark backgrounds.
    brand: "bg-brand text-stone-950 hover:bg-stone-50",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-pill px-6 py-3 font-medium whitespace-nowrap transition-colors duration-(--duration-base) ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
