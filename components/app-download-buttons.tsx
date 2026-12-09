"use client";

import { Cpu, Download, Puzzle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { getAppDownloads, type App } from "@/lib/data/apps";

interface AppDownloadButtonsProps {
  app: App;
  size?: "default" | "lg";
  compact?: boolean;
}

export function AppDownloadButtons({ app, size = "default", compact = false }: AppDownloadButtonsProps) {
  const t = useTranslations("download");
  const tApp = useTranslations(`apps.${app.slug}`);
  const downloads = getAppDownloads(app);
  const buttonSize = size === "lg" ? "lg" : "default";
  const versionLabel = app.latestVersion ? `v${app.latestVersion}` : "";

  const archLabels: Record<string, string> = {
    "apple-silicon": t("appleSilicon"),
    intel: t("intel"),
    universal: t("download"),
  };

  if (app.storeUrl) {
    return (
      <Button size={buttonSize} asChild>
        <a href={app.storeUrl} target="_blank" rel="noopener noreferrer">
          <Puzzle className="h-4 w-4" aria-hidden />
          {t("addToChrome")}
        </a>
      </Button>
    );
  }

  if (downloads.length === 0) {
    return (
      <Button size={buttonSize} disabled>
        <Download className="h-4 w-4" />
        {tApp("comingSoon")}
      </Button>
    );
  }

  if (downloads.length === 1) {
    const [dl] = downloads;
    const localDownload = dl.url.startsWith("/downloads/");
    return (
      <Button size={buttonSize} asChild>
        <a
          href={dl.url}
          download={localDownload || undefined}
          target={localDownload ? undefined : "_blank"}
          rel={localDownload ? undefined : "noopener noreferrer"}
        >
          <Download className="h-4 w-4" />
          {compact ? t("download") : app.downloadLabel ??
            t("appVersion", {
              name: app.name,
              version: app.latestVersion ?? "",
            })}
        </a>
      </Button>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto">
      <p className="text-sm text-muted-foreground">
        {tApp("downloadChoose", { name: app.name, version: versionLabel })}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {downloads.map((dl) => (
          <Button key={dl.arch} size={buttonSize} asChild>
            <a href={dl.url} target="_blank" rel="noopener noreferrer">
              <Cpu className="h-4 w-4" />
              {archLabels[dl.arch] ?? dl.label}
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
}
