import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteLogo } from "@/components/site-logo";
import { navHrefs, siteConfig } from "@/lib/site";

export async function SiteFooter() {
  const t = await getTranslations("nav");
  const meta = await getTranslations("meta");

  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="container flex flex-col gap-8 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center" aria-label={siteConfig.name}>
            <SiteLogo size={28} />
          </Link>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {meta("siteDescription")}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {navHrefs.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>
      </div>

      <div className="container text-xs text-muted-foreground">
        <p className="border-t border-border py-5">
          © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.developer} ·{" "}
          <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
            {siteConfig.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
