import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getSettings } from "@/sanity/lib/data";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { navItems } from "./navigation";

export async function Header() {
  const settings = await getSettings();
  const items = navItems(settings);
  const ctaLabel = settings?.ctaLabel || "Start a project";

  return (
    <header className="relative border-b border-line bg-bg">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-gutter py-3">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
          <Logo className="size-10 shrink-0" title="" />
          <span>River Rock Creative</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden gap-6 md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <MobileNav items={items} />
          <Link
            href="/contact"
            className="hidden rounded-pill bg-fg px-5 py-2 font-medium whitespace-nowrap text-bg transition-colors duration-(--duration-base) hover:bg-accent-text sm:inline-flex"
          >
            {ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
