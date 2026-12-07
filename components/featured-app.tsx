import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AppDownloadButtons } from "@/components/app-download-buttons";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

export async function FeaturedApp({ app }: { app: App }) {
  const t = await getTranslations("appsPage");

  return (
    <section className="product-stage grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-5 rounded-[1.35rem] border border-emerald-950/8 p-4 sm:gap-x-10 sm:px-10 sm:py-8 lg:pr-16">
      <h2 className="col-start-1 row-start-1 text-[2rem] leading-tight font-semibold tracking-tight sm:self-end sm:text-[2.65rem]">
        {app.name}
      </h2>
      <AppIcon
        app={app}
        size={170}
        className="col-start-2 row-start-1 size-20 drop-shadow-[0_14px_23px_#14443529] sm:row-span-2 sm:size-[10.625rem]"
        sizes="(min-width: 640px) 170px, 80px"
        decorative
      />
      <div className="col-span-2 row-start-2 sm:col-span-1">
        <p className="max-w-xl leading-relaxed text-secondary-foreground sm:text-lg">{t("featuredSummary")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5 sm:gap-y-3">
          <AppDownloadButtons app={app} />
          <Link href={`/apps/${app.slug}`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {t("details")}
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
