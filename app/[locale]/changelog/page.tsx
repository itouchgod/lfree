import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChangelogTimeline } from "@/components/changelog-timeline";
import { PageHeader } from "@/components/page-header";
import { getChangelogEntries } from "@/lib/data/changelog";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "changelog" });
  return { title: t("title"), description: t("description") };
}

export default async function ChangelogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("changelog");
  const entries = getChangelogEntries(locale as "en" | "zh");

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <section className="container pb-14 sm:pb-20">
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("empty")}</p>
        ) : (
          <ChangelogTimeline entries={entries} locale={locale as "en" | "zh"} readUpdate={t("readUpdate")} />
        )}
      </section>
    </>
  );
}
