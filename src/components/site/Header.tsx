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
    <header className="relative border-b border-line bg-bg">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-gutter py-3">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
          <Logo className="size-10 shrink-0" title="" />
          <span className="whitespace-nowrap max-[380px]:text-body-s">River Rock Creative</span>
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
            className={buttonClass("primary", "sm", "max-sm:hidden")}
          >
            {ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
