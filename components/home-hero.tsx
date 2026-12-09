import type { CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { App } from "@/lib/data/apps";

const positions: Record<string, string> = {
  macclean: "left-[4%] top-[7%] size-24 sm:size-32",
  mmh: "left-[40%] top-[2%] size-20 sm:size-28",
  filenest: "right-[2%] top-[10%] size-20 sm:size-28",
  wubi: "left-[28%] bottom-[2%] size-20 sm:size-28",
  "tab-x": "right-[18%] bottom-[4%] size-20 sm:size-28",
};

export function HomeHero({
  apps,
  title,
  description,
  cta,
}: {
  apps: App[];
  title: string;
  description: string;
  cta: string;
}) {
  return (
    <section className="container grid items-center gap-8 border-b border-border py-12 sm:py-14 lg:grid-cols-2 lg:gap-10 lg:py-16">
      <div className="relative z-10 max-w-3xl">
        <h1 className="display-title whitespace-pre-line text-[clamp(2.25rem,5.1vw,4.75rem)]">
          {title}
        </h1>
        <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
          {description}
        </p>
        <Button asChild size="lg" className="mt-7">
          <Link href="/apps">
            {cta}
            <ArrowDownRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </div>

      <div className="relative mx-auto aspect-[1.55/1] w-full max-w-[32rem]" aria-hidden>
        <div className="absolute inset-x-[4%] bottom-[13%] h-[42%] rounded-[50%] border-t border-primary/70 [transform:rotate(-10deg)]" />
        {apps.map((app, index) => (
          <AppIcon
            key={app.slug}
            app={app}
            size={132}
            decorative
            className={`icon-drift absolute drop-shadow-[0_22px_25px_rgba(20,30,60,0.18)] ${positions[app.slug] ?? "hidden"}`}
            style={{
              "--icon-delay": `${index * -0.85}s`,
              "--icon-rotate": `${[-8, 5, -5, 7, -3][index] ?? 0}deg`,
            } as CSSProperties}
            sizes="(min-width: 640px) 132px, 96px"
          />
        ))}
      </div>
    </section>
  );
}
