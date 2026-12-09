import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { AppDownloadButtons } from "@/components/app-download-buttons";
import { AppIcon } from "@/components/app-icon";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getAppDownloads, type App } from "@/lib/data/apps";

export function HomeFeaturedApp({ app, detailsLabel, downloadLabel }: {
  app: App;
  detailsLabel: string;
  downloadLabel: string;
}) {
  const screenshot = app.screenshots?.[0];
  const hasDownloadOptions = !app.storeUrl && getAppDownloads(app).length > 1;
  const href = `/apps/${app.slug}`;

  return (
    <article className="grid content-start items-center gap-5 sm:gap-8 md:content-center md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      <div className="self-start md:self-center">
        <div className="flex items-start gap-3.5 sm:gap-5">
          <AppIcon app={app} size={72} className="size-14 drop-shadow-[0_8px_12px_#14203b22] sm:size-[4.5rem]" sizes="(min-width: 640px) 72px, 56px" decorative />
          <div className="min-w-0">
            <h2 className="display-title text-[clamp(1.75rem,3.6vw,3rem)]">{app.name}</h2>
            <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-muted-foreground sm:text-base">{app.tagline}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:mt-6">
          {hasDownloadOptions ? (
            <Button asChild>
              <Link href={`${href}#download`}>
                <Download className="size-4" aria-hidden />
                {downloadLabel}
              </Link>
            </Button>
          ) : (
            <AppDownloadButtons app={app} compact />
          )}
          <Link href={href} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {detailsLabel}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-border/65 bg-[#f5f7fb]">
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            fill
            className="object-contain p-3 drop-shadow-[0_10px_14px_#14203b20] sm:p-5"
            sizes="(min-width: 1344px) 720px, (min-width: 768px) 55vw, 94vw"
          />
        ) : (
          <AppIcon app={app} size={172} className="size-28 drop-shadow-[0_16px_22px_#14203b29] sm:size-[10.75rem]" sizes="(min-width: 640px) 172px, 112px" decorative />
        )}
      </div>
    </article>
  );
}
