import Link from "next/link";
import { Logo } from "@/components/Logo";
import { buttonClass } from "@/components/button";
import { getSettings } from "@/sanity/lib/data";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { navItems } from "./navigation";

export async function Header() {
  const settings = await getSettings();
  const items = navItems(settings);
  const ctaLabel = settings?.ctaLabel || "Start a project";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-gutter py-4 md:py-5">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Logo className="size-14 md:size-16" title="" />
          {/* Visually hidden: the link's name for screen readers and search engines. */}
          <span className="sr-only">River Rock Creative</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden gap-6 text-body-l font-medium md:flex lg:gap-8">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <MobileNav items={items} />
          <Link
            href="/contact"
            className={buttonClass("primary", "md", "max-sm:hidden")}
          >
            {ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
