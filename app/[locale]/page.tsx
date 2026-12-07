import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { FeaturedApp } from "@/components/featured-app";
import { PageHeader } from "@/components/page-header";
import { Link } from "@/i18n/navigation";
import { getLocalizedPublishedApps, type AppMessages } from "@/lib/data/apps-i18n";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [{ default: messages }, t] = await Promise.all([
    import(`@/messages/${locale}.json`),
    getTranslations("home"),
  ]);
  const apps = getLocalizedPublishedApps(messages.apps as Record<string, AppMessages>);
  const featured = apps.find((app) => app.slug === "macclean");

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <div className="container space-y-8 pb-14 sm:pb-16">
        {featured && <FeaturedApp app={featured} />}
        <section>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">{t("products")}</h2>
            <Link href="/apps" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              {t("allApps")}
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {apps.map((app) => <AppCard key={app.slug} app={app} />)}
          </div>
        </section>
      </div>
    </>
  );
}
