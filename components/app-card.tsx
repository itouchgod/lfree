import { ChevronRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

export function AppCard({ app, statusLabel }: { app: App; statusLabel?: string }) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="group grid h-full min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-5 sm:px-5"
    >
      <AppIcon app={app} size={76} className="size-14 sm:size-[4.75rem]" sizes="(min-width: 640px) 76px, 56px" decorative />
      <div>
        <h3 className="text-xl leading-tight font-semibold tracking-tight">{app.name}</h3>
        <p className="mt-1 text-sm leading-snug text-secondary-foreground lg:text-[15px]">{app.tagline}</p>
        <p className="mt-1.5 text-xs text-muted-foreground lg:text-sm">
          {[app.type, app.latestVersion && `v${app.latestVersion}`, app.status !== "Released" && statusLabel].filter(Boolean).join(" · ")}
        </p>
      </div>
      <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary" aria-hidden />
    </Link>
  );
}
