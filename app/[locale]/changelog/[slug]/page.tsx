import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getChangelogEntry, getChangelogTitle } from "@/lib/data/changelog";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const entry = getChangelogEntry(slug, locale);
  if (!entry) notFound();
  return {
    title: getChangelogTitle(entry.frontmatter),
    description: entry.frontmatter.description,
  };
}

export default async function ChangelogSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const entry = getChangelogEntry(slug, locale);
  if (!entry) notFound();
  const t = await getTranslations("changelog");

  return (
    <article className="container py-10 sm:py-14">
      <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 sm:p-10">
        <Link href="/changelog" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="size-4" aria-hidden />
          {t("backToAll")}
        </Link>
        <time dateTime={entry.frontmatter.date} className="block text-sm text-muted-foreground">
          {formatDate(entry.frontmatter.date, locale)}
        </time>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{getChangelogTitle(entry.frontmatter)}</h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">{entry.frontmatter.description}</p>
        <div className="mt-7 border-t border-border pt-6">
          <MarkdownContent content={entry.content} />
        </div>
      </div>
    </article>
  );
}
