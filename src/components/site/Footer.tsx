import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getSettings } from "@/sanity/lib/data";
import { navItems } from "./navigation";
import { StickyCta } from "./StickyCta";
import { cacheLife } from "next/cache";

// Cached so reading the clock doesn't make every page dynamic; refreshes daily.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const settings = await getSettings();
  const items = navItems(settings);
  const year = await currentYear();

  return (
    <>
      <footer className="surface-alt pb-24 sm:pb-0">
        <div className="mx-auto grid max-w-content gap-10 px-gutter py-14 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 font-semibold">
              <Logo className="size-10" title="" />
              River Rock Creative
            </Link>
            {settings?.footerNote && <p className="mt-4 max-w-sm text-body">{settings.footerNote}</p>}
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-3 space-y-2">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow">Get in touch</h2>
            <address className="mt-3 space-y-2 not-italic">
              {settings?.location && <p>{settings.location}</p>}
              {settings?.contactEmail && (
                <p>
                  <a href={`mailto:${settings.contactEmail}`} className="link">
                    {settings.contactEmail}
                  </a>
                </p>
              )}
              {settings?.phone && (
                <p>
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                    {settings.phone}
                  </a>
                </p>
              )}
            </address>
            {settings?.social && settings.social.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-4">
                {settings.social.map((s) =>
                  s.url ? (
                    <li key={s._key}>
                      <a href={s.url} className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                        {s.label}
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
            )}
          </div>
        </div>
        <div className="mx-auto max-w-content px-gutter pb-8 text-body-s text-body">
          © {year} River Rock Creative, Inc.
        </div>
      </footer>
      <StickyCta label={settings?.ctaLabel || "Start a project"} />
    </>
  );
}
