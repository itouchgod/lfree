import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { HomeFeaturedApp } from "@/components/home-featured-app";
import { HomeHero } from "@/components/home-hero";
import { Link } from "@/i18n/navigation";
import { getLocalizedPublishedApps, type AppMessages } from "@/lib/data/apps-i18n";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [{ default: messages }, t, tApps] = await Promise.all([
    import(`@/messages/${locale}.json`),
    getTranslations("home"),
    getTranslations("appsPage"),
  ]);
  const apps = getLocalizedPublishedApps(messages.apps as Record<string, AppMessages>);
  const featured = apps.find((app) => app.slug === "filenest");
  const showcaseApps = featured ? [featured, ...apps.filter((app) => app !== featured)] : apps;
  const slides = showcaseApps.map((app) => ({
    name: app.name,
    content: <HomeFeaturedApp app={app} detailsLabel={tApps("details")} downloadLabel={tApps("chooseDownload")} />,
  }));

  return (
    <>
      <HomeHero apps={apps} title={t("title")} description={t("description")} cta={t("primaryCta")} />
      {slides.length > 0 && (
        <div className="container border-b border-border py-10 sm:py-14">
          <FeaturedCarousel slides={slides} />
        </div>
      )}
      <section className="container py-12 sm:py-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <h2 className="display-title text-2xl sm:text-3xl">{t("products")}</h2>
          <Link href="/apps" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            {t("allApps")}
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div>
          {apps.map((app) => <AppCard key={app.slug} app={app} />)}
        </div>
      </section>
    </>
  );
}
