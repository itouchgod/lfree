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
  const titleLines = title.includes("，")
    ? [title.slice(0, title.indexOf("，") + 1), title.slice(title.indexOf("，") + 1)]
    : title.includes(". ")
      ? [title.slice(0, title.indexOf(". ") + 1), title.slice(title.indexOf(". ") + 2)]
      : [title];

  return (
    <section className="container grid min-h-[min(46rem,calc(100svh-4.5rem))] items-center gap-10 border-b border-border py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(28rem,1.05fr)] lg:py-20">
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-[clamp(3.7rem,8vw,7rem)] leading-[0.88] font-semibold tracking-[-0.075em]">
          {titleLines.map((line) => <span key={line} className="block">{line}</span>)}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-2xl">
          {description}
        </p>
        <Button asChild size="lg" className="mt-9">
          <Link href="/apps">
            {cta}
            <ArrowDownRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </div>

      <div className="relative mx-auto aspect-[1.15/1] w-full max-w-[38rem]" aria-hidden>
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
