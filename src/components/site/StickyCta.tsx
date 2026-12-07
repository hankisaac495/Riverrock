import Link from "next/link";
import { buttonClass } from "@/components/button";

/**
 * Persistent "Start a project" button on small screens, where the header
 * button is hidden. Sits bottom-right, clear of page content.
 */
export function StickyCta({ label }: { label: string }) {
  return (
    <Link
      href="/contact"
      className={buttonClass("primary", "md", "fixed right-4 bottom-4 z-30 shadow-soft sm:hidden")}
    >
      {label}
    </Link>
  );
}
