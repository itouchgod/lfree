import type { Metadata } from "next";
import { ArrowLeft, BookOpen, ChevronDown, FileText } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/app-icon";
import { AppDownloadPanel } from "@/components/app-download-panel";
import { AppDownloadButtons } from "@/components/app-download-buttons";
import { AppInfoGrid } from "@/components/app-info-grid";
import { AppScreenshots } from "@/components/app-screenshots";
import { Badge, statusToBadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { docSlugForApp } from "@/lib/app-docs";
import { appsBase } from "@/lib/data/apps-i18n";
import {
  getLocalizedApp,
  type AppMessages,
} from "@/lib/data/apps-i18n";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return appsBase
    .filter((a) => a.published)
    .map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const app = getLocalizedApp(slug, messages.apps as Record<string, AppMessages>);
  if (!app) return { title: "App Not Found" };
  return {
    title: app.name,
    description: app.description,
    keywords: [app.name, app.type, app.category, ...app.tags],
  };
}

export default async function AppDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const messages = (await import(`@/messages/${locale}.json`)).default;
  const appMessages = messages.apps as Record<string, AppMessages>;
  const app = getLocalizedApp(slug, appMessages);
  if (!app) notFound();

  const [t, tInfo, tStatus] = await Promise.all([
    getTranslations("appDetail"),
    getTranslations("appInfo"),
    getTranslations("status"),
  ]);
  const docSlug = docSlugForApp(slug);
  const screenshots = app.screenshots ?? [];

  return (
    <>
      <section className="container py-10 md:py-16">
        <Link href="/apps" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="size-4" aria-hidden />
          {t("allApps")}
        </Link>
        <div className={`grid gap-10 border-y border-border py-8 sm:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 ${screenshots.length ? "bg-card" : "product-stage px-6"}`}>
          <div className="max-w-2xl space-y-4">
            {app.status !== "Released" && (
              <Badge variant={statusToBadgeVariant(app.status)}>
                {tStatus(app.status)}
              </Badge>
            )}
            <div className="flex items-center gap-4">
              <AppIcon app={app} size={76} className={screenshots.length ? "size-16 sm:size-[4.75rem]" : "size-16 lg:hidden"} decorative />
              <div>
                <h1 className="text-5xl font-semibold tracking-[-0.055em] md:text-7xl">
                  {app.name}
                </h1>
                <p className="mt-2 text-base text-muted-foreground md:text-lg">{app.tagline}</p>
              </div>
            </div>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{app.description}</p>
            <div className="flex flex-col gap-3 pt-1">
              <div id="download" className="flex scroll-mt-20"><AppDownloadButtons app={app} /></div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" asChild>
                  <Link href={`/docs/${docSlug}`}>
                    <BookOpen className="h-4 w-4" />
                    {t("documentation")}
                  </Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/changelog">
                    <FileText className="h-4 w-4" />
                    {t("changelog")}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {screenshots.length > 0 ? (
            <AppScreenshots
              screenshots={screenshots}
              showTitle={false}
              dotLabels={appMessages[slug]?.screenshotTabs ?? []}
              layout={app.screenshotLayout ?? "mixed"}
              embedded
            />
          ) : (
            <div className="hidden justify-center lg:flex">
              <AppIcon app={app} size={220} className="drop-shadow-[0_16px_24px_#14443529]" decorative />
            </div>
          )}
        </div>
      </section>

      <AppInfoGrid
        app={app}
        locale={locale}
        labels={{
          version: tInfo("version"),
          updated: tInfo("updated"),
          macos: tInfo("macos"),
          format: tInfo("format"),
          data: tInfo("data"),
          network: tInfo("network"),
          title: tInfo("title"),
          architecture: tInfo("architecture"),
          channel: tInfo("channel"),
        }}
      />

      <section className="container pb-14 md:pb-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div>
            <h2 className="mb-5 text-xl font-semibold">{t("features")}</h2>
            <ul className="grid border-t border-border md:grid-cols-2">
              {app.features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 border-b border-border py-4 text-sm leading-relaxed md:odd:pr-5 md:even:border-l md:even:pl-5"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            {app.faq.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-xl font-semibold">{t("faq")}</h2>
                <div className="divide-y divide-border border-y border-border">
                  {app.faq.map(({ question, answer }) => (
                    <details key={question} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 text-sm font-medium [&::-webkit-details-marker]:hidden">
                        {question}
                        <ChevronDown className="size-4 shrink-0 text-primary group-open:rotate-180" aria-hidden />
                      </summary>
                      <p className="mt-2 pb-1 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          <AppDownloadPanel app={app} />
        </div>
      </section>
    </>
  );
}
