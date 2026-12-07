import Link from "next/link";
import { Logo } from "@/components/Logo";

// Placeholder chrome for the scaffold. Phase 3 replaces this with the real
// header, nav (from siteSettings) and footer.
const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
];

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="border-b border-line">
        <div className="mx-auto flex max-w-content items-center justify-between gap-6 px-gutter py-4">
          <Link href="/" className="flex items-center gap-3 font-semibold">
            <Logo className="size-10" title="" />
            <span>River Rock Creative</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-6">
            <ul className="hidden gap-6 md:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="rounded-pill bg-fg px-4 py-2 font-medium whitespace-nowrap sm:px-5 text-bg transition-colors duration-(--duration-base) hover:bg-accent-text"
            >
              Start a project
            </Link>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="mt-section border-t border-line">
        <div className="mx-auto max-w-content px-gutter py-10 text-step--1 text-muted">
          <p>River Rock Creative, Inc. · Washington, DC area</p>
          {/* TODO(client): contact email, phone and street address for the footer */}
        </div>
      </footer>
    </>
  );
}
