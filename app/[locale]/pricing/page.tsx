import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/cta-section";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return { title: t("title"), description: t("description") };
}

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricing");
  const plans = t.raw("plans") as Plan[];

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
      />
      <section className="container pb-20">
        <div className="grid border-t border-border lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="border-b border-border py-7 lg:border-l lg:px-7 lg:first:border-l-0"
            >
              <header>
                <h2 className="text-lg font-semibold">{plan.name}</h2>
                <p className="mt-3 text-4xl font-semibold tracking-[-0.04em]">{plan.price}</p>
                <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              </header>
              <div className="mt-7 space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "secondary"}
                  asChild
                >
                  <a href={`mailto:${siteConfig.email}`}>{plan.cta}</a>
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          {t("note")}
        </p>
      </section>
      <CtaSection />
    </>
  );
}
