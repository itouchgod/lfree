import { ChevronRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

export function AppCard({ app, statusLabel }: { app: App; statusLabel?: string }) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="group grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-5 transition-colors last:border-b hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-6 sm:py-6"
    >
      <AppIcon app={app} size={72} className="size-14 transition-transform duration-300 group-hover:-translate-y-1 sm:size-[4.5rem]" sizes="(min-width: 640px) 72px, 56px" decorative />
      <div className="min-w-0 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8">
        <div>
          <h3 className="text-xl leading-tight font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">{app.name}</h3>
          <p className="mt-1 line-clamp-1 text-sm leading-snug text-muted-foreground sm:text-base">{app.tagline}</p>
        </div>
        <p className="mt-2 text-xs text-muted-foreground sm:mt-0 sm:text-sm">
          {[app.type, app.latestVersion && `v${app.latestVersion}`, app.status !== "Released" && statusLabel].filter(Boolean).join(" · ")}
        </p>
      </div>
      <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
    </Link>
  );
}
