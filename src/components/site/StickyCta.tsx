import Link from "next/link";

/**
 * Persistent "Start a project" button on small screens, where the header
 * button is hidden. Sits bottom-right, clear of page content.
 */
export function StickyCta({ label }: { label: string }) {
  return (
    <Link
      href="/contact"
      className="fixed right-4 bottom-4 z-30 rounded-pill bg-fg px-5 py-3 font-medium text-bg shadow-lg sm:hidden"
    >
      {label}
    </Link>
  );
}
