import { ChevronRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { ContentItem } from "@/lib/content";
import { getPublishedAppBySlug } from "@/lib/data/apps";
import { getChangelogTitle } from "@/lib/data/changelog";
import { formatDate } from "@/lib/utils";

export function ChangelogTimeline({
  entries,
  locale,
  readUpdate,
}: {
  entries: ContentItem[];
  locale: Locale;
  readUpdate: string;
}) {
  return (
    <ol className="divide-y divide-border rounded-2xl border border-border bg-card px-4 sm:px-7">
      {entries.map(({ slug, frontmatter }) => {
        const app = frontmatter.appSlug ? getPublishedAppBySlug(frontmatter.appSlug) : undefined;
        const title = getChangelogTitle(frontmatter);

        return (
          <li key={slug} className="grid gap-y-2 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-0 sm:py-6">
            <time dateTime={frontmatter.date} className="text-sm text-muted-foreground sm:pt-1 sm:pr-4">
              {formatDate(frontmatter.date, locale)}
            </time>
            <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5 sm:border-l sm:border-border sm:pl-5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-4">
              {app && <AppIcon app={app} size={48} className="size-10 sm:size-12" sizes="(min-width: 640px) 48px, 40px" decorative />}
              <div className="col-start-2">
                <h2 className="text-lg leading-tight font-semibold tracking-tight sm:text-xl">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-secondary-foreground">{frontmatter.description}</p>
                {Boolean(frontmatter.highlights?.length) && (
                  <ul className="mt-2 list-disc space-y-0.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                    {frontmatter.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
              </div>
              <Link
                href={`/changelog/${slug}`}
                aria-label={`${readUpdate} · ${title}`}
                className="col-start-2 inline-flex min-h-9 w-fit items-center gap-0.5 text-sm font-medium text-primary underline-offset-4 hover:underline lg:col-start-3"
              >
                {readUpdate}
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
