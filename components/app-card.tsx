import { ChevronRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

export function AppCard({ app, statusLabel }: { app: App; statusLabel?: string }) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="group grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 border-t border-border py-4 transition-colors last:border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-5 sm:py-5"
    >
      <AppIcon app={app} size={60} className="size-12 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 sm:size-[3.75rem]" sizes="(min-width: 640px) 60px, 48px" decorative />
      <div className="min-w-0 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
        <div>
          <h3 className="text-lg leading-snug font-semibold tracking-[-0.015em] transition-colors group-hover:text-primary sm:text-[1.375rem]">{app.name}</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">{app.tagline}</p>
        </div>
        <p className="mt-1.5 text-xs tabular-nums text-muted-foreground md:mt-0 md:text-sm">
          {[app.type, app.latestVersion && `v${app.latestVersion}`, app.status !== "Released" && statusLabel].filter(Boolean).join(" · ")}
        </p>
      </div>
      <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
    </Link>
  );
}
