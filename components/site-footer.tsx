import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteLogo } from "@/components/site-logo";
import { footerHrefs, siteConfig } from "@/lib/site";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const meta = await getTranslations("meta");

  return (
    <footer className="mt-auto border-t border-border/65 bg-secondary/55">
      <div className="container flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <Link href="/" className="inline-flex items-center" aria-label={siteConfig.name}>
            <SiteLogo size={28} />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {meta("siteDescription")}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {footerHrefs.map((link) => (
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
        <p className="border-t border-border/85 py-4">
          © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.developer}{" "}
          ·{" "}
          <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
            {siteConfig.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
