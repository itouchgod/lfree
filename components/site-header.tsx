"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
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
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-white/92 backdrop-blur-xl">
      <div className="container flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={siteConfig.name}>
          <SiteLogo size={32} priority />
        </Link>

        <nav className="hidden h-full items-center gap-7 md:flex">
          {navHrefs.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
              className={cn(
                "relative flex h-full items-center whitespace-nowrap text-[0.925rem] font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom:-1px after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground",
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "text-foreground after:scale-x-100"
                  : ""
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LocaleSwitcher />
          <Button asChild size="sm" className="px-4">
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
                {navHrefs.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "border-b border-border px-1 py-4 text-lg font-medium transition-colors",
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
