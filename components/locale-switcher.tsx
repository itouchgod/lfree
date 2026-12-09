"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<Locale, string> = {
  en: "EN",
  zh: "中文",
};

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const t = useTranslations("locale");
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(next: Locale) {
    router.replace(pathname, { locale: next });
  }

  return (
    <div
      className="flex shrink-0 items-center gap-0.5 rounded-full border border-border/75 p-0.5 text-xs"
      role="group"
      aria-label={t("switch")}
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          aria-pressed={locale === loc}
          onClick={() => switchLocale(loc)}
          className={cn(
            "min-h-8 rounded-full px-2.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
            locale === loc
              ? "bg-secondary text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {labels[loc]}
        </button>
      ))}
    </div>
  );
}
