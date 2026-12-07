import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppBrowser } from "@/components/app-browser";
import { FeaturedApp } from "@/components/featured-app";
import { PageHeader } from "@/components/page-header";
import {
  getLocalizedPublishedApps,
  type AppMessages,
} from "@/lib/data/apps-i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("apps"), description: t("apps") };
}

export default async function AppsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await import(`@/messages/${locale}.json`)).default;
  const appMessages = messages.apps as Record<string, AppMessages>;
  const apps = getLocalizedPublishedApps(appMessages);

  const [tApps, tStatus] = await Promise.all([
    getTranslations("appsPage"),
    getTranslations("status"),
  ]);
  const featured = apps.find((app) => app.slug === "macclean");

  return (
    <>
      <PageHeader title={tApps("title")} description={tApps("description")} />
      <section className="container space-y-6 pb-12 sm:space-y-7 sm:pb-16">
        {featured && <FeaturedApp app={featured} />}
        <AppBrowser
          apps={apps}
          labels={{
            searchPlaceholder: tApps("searchPlaceholder"),
            allCategories: tApps("allCategories"),
            allStatuses: tApps("allStatuses"),
            filters: tApps("filters"),
            empty: tApps("empty"),
            showing: tApps("showing"),
            result: tApps("result"),
            results: tApps("results"),
            reset: tApps("reset"),
            statusLabels: {
              Released: tStatus("Released"),
              "In Development": tStatus("In Development"),
              Prototype: tStatus("Prototype"),
              "Internal Tool": tStatus("Internal Tool"),
            },
          }}
        />
      </section>
    </>
  );
}
