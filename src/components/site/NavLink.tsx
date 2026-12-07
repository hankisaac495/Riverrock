"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Nav link that marks the current section with aria-current. */
export function NavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const pathname = usePathname();
  const current = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`underline-offset-8 hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8 aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 ${className}`}
    >
      {children}
    </Link>
  );
}
