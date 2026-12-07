import { ChevronRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppIcon } from "@/components/app-icon";
import { PageHeader } from "@/components/page-header";
import { Link } from "@/i18n/navigation";
import { docSlugForApp } from "@/lib/app-docs";
import { getPublishedApps } from "@/lib/data/apps";
import { getDocs } from "@/lib/data/docs";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "docs" });
  return { title: t("title"), description: t("description") };
}

export default async function DocsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("docs");
  const appsByDoc = new Map(
    getPublishedApps().map((app) => [docSlugForApp(app.slug), app])
  );
  const docs = getDocs(locale as "en" | "zh").flatMap((doc) => {
    const app = appsByDoc.get(doc.slug);
    return app ? [{ doc, app }] : [];
  });

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <section className="container pb-14 sm:pb-20">
        <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
          {docs.map(({ doc, app }) => (
            <li key={doc.slug} className="first:rounded-t-2xl last:rounded-b-2xl">
              <Link
                href={`/docs/${doc.slug}`}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-[inherit] px-4 py-5 transition-colors hover:bg-accent/35 focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:gap-x-6 sm:px-7 sm:py-6"
              >
                <AppIcon app={app} size={66} className="row-span-2 size-12 self-start sm:row-span-1 sm:size-[4.125rem] sm:self-center" sizes="(min-width: 640px) 66px, 48px" decorative />
                <div>
                  <h2 className="text-lg leading-snug font-semibold tracking-tight sm:text-xl">{doc.frontmatter.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{doc.frontmatter.description}</p>
                </div>
                <time dateTime={doc.frontmatter.date} className="col-start-2 row-start-2 text-xs text-muted-foreground sm:col-start-3 sm:row-start-1 sm:text-sm">
                  {formatDate(doc.frontmatter.date, locale)}
                </time>
                <ChevronRight className="col-start-3 row-start-1 size-4 text-muted-foreground group-hover:text-primary sm:col-start-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
