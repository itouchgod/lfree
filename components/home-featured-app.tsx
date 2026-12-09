import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AppDownloadButtons } from "@/components/app-download-buttons";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

export function HomeFeaturedApp({ app, detailsLabel }: { app: App; detailsLabel: string }) {
  const screenshot = app.screenshots?.[0];

  return (
    <section className="container border-b border-border py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
        <div>
          <div className="flex items-center gap-5">
            <AppIcon app={app} size={88} className="size-20 drop-shadow-[0_14px_18px_rgba(20,30,60,0.15)]" decorative />
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">{app.name}</h2>
              <p className="mt-2 text-muted-foreground">{app.tagline}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <AppDownloadButtons app={app} />
            <Link href={`/apps/${app.slug}`} className="editorial-link inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              {detailsLabel}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        {screenshot && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.15rem] border border-border bg-secondary shadow-elevated">
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 92vw, 700px"
            />
          </div>
        )}
      </div>
    </section>
  );
}
