"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { SiteSearch } from "@/components/site-search";
import { SiteLogo } from "@/components/site-logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { navHrefs, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/75 bg-card/90 backdrop-blur-xl">
      <div className="container flex h-[3.75rem] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={siteConfig.name}>
          <SiteLogo size={32} priority />
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {navHrefs.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "bg-accent text-accent-foreground"
                  : ""
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <SiteSearch />
          <LocaleSwitcher />
          <Button asChild size="sm" variant="link" className="border-l border-border rounded-none px-3 text-sm">
            <Link href="/apps">{t("download")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LocaleSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t("openMenu")}>
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetTitle className="sr-only">{t("openMenu")}</SheetTitle>
              <div className="mt-8 flex flex-col gap-2">
                <SiteSearch compact onSearch={() => setOpen(false)} />
                <hr className="my-4 border-border" />
                {navHrefs.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base transition-colors hover:bg-accent",
                      pathname === link.href
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {t(link.key)}
                  </Link>
                ))}
                <hr className="my-4 border-border" />
                <Button asChild className="w-full">
                  <Link href="/apps" onClick={() => setOpen(false)}>
                    {t("downloadApps")}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
