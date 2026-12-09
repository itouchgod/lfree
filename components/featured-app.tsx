import { ChevronRight, Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AppDownloadButtons } from "@/components/app-download-buttons";
import { AppIcon } from "@/components/app-icon";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getAppDownloads, type App } from "@/lib/data/apps";

const stageClass: Record<string, string> = {
  macclean: "product-stage",
  mmh: "bg-linear-to-br from-[#edf1ff] to-[#e0e7f7]",
  filenest: "bg-linear-to-br from-[#eff0ff] to-[#e8e2fa]",
  wubi: "bg-linear-to-br from-[#e7efff] to-[#dce9fb]",
  "tab-x": "bg-linear-to-br from-[#fff4e7] to-[#fae7d9]",
};

function FeaturedSlide({ app, summary, detailsLabel, downloadLabel }: {
  app: App;
  summary: string;
  detailsLabel: string;
  downloadLabel: string;
}) {
  const href = `/apps/${app.slug}`;
  const downloads = getAppDownloads(app);
  return (
    <article className={`grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr] items-center gap-x-3 gap-y-4 rounded-[1.35rem] border border-foreground/8 p-4 sm:grid-rows-[1fr_auto] sm:gap-x-10 sm:px-10 sm:py-8 lg:pr-16 ${stageClass[app.slug] ?? "bg-secondary"}`}>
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
      <div className="col-span-2 row-start-2 self-start sm:col-span-1">
        <p className="max-w-xl leading-relaxed text-secondary-foreground sm:text-lg">{summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5 sm:gap-y-3">
          {(app.storeUrl || downloads.length === 1) && <AppDownloadButtons app={app} />}
          {!app.storeUrl && downloads.length > 1 && (
            <Button asChild>
              <Link href={`${href}#download`}>
                <Download className="size-4" aria-hidden />
                {downloadLabel}
              </Link>
            </Button>
          )}
          <Link href={href} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {detailsLabel}
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export async function FeaturedApps({ apps }: { apps: App[] }) {
  const t = await getTranslations("appsPage");
  const slides = apps.filter((app) => app.featured).map((app) => ({
    name: app.name,
    content: (
      <FeaturedSlide
        app={app}
        summary={app.slug === "macclean" ? t("featuredSummary") : app.tagline}
        detailsLabel={t("details")}
        downloadLabel={t("chooseDownload")}
      />
    ),
  }));

  return <FeaturedCarousel slides={slides} />;
}
