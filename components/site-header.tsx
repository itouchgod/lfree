"use client";

import { ChevronRight, Menu } from "lucide-react";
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

  function currentPage(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-white/95 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex w-fit shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label={siteConfig.name}>
          <SiteLogo size={32} priority />
        </Link>

        <nav aria-label={t("menu")} className="hidden items-center gap-0.5 rounded-full bg-secondary/75 p-1 md:flex">
          {navHrefs.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPage(link.href)}
              className="inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-3.5 text-sm leading-none font-medium text-muted-foreground transition-colors hover:bg-white/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:bg-white aria-[current=page]:text-accent-foreground aria-[current=page]:shadow-[0_1px_4px_#1827401a] lg:px-4"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center justify-self-end gap-3 md:flex">
          <LocaleSwitcher />
          <Button asChild size="sm" className="rounded-full px-4 text-sm">
            <Link href="/apps">{t("download")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LocaleSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full border-transparent" aria-label={t("openMenu")}>
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto" closeLabel={t("closeMenu")} aria-describedby={undefined}>
              <SheetTitle className="text-lg font-semibold">{t("menu")}</SheetTitle>
              <nav aria-label={t("menu")} className="mt-3 flex flex-col gap-1">
                {navHrefs.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentPage(link.href)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      currentPage(link.href)
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {t(link.key)}
                    <ChevronRight className="size-4" aria-hidden />
                  </Link>
                ))}
              </nav>
              <Button asChild className="mt-3 w-full">
                <Link href="/apps" onClick={() => setOpen(false)}>
                  {t("downloadApps")}
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
