import Image from "next/image";
import type { App } from "@/lib/data/apps";
import { cn } from "@/lib/utils";

interface AppIconProps {
  app: Pick<App, "name" | "iconSrc">;
  size?: number;
  className?: string;
  preload?: boolean;
}

export function AppIcon({
  app,
  size = 40,
  className,
  preload = false,
}: AppIconProps) {
  if (!app.iconSrc) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-[22%] bg-primary/10 font-semibold text-primary ring-1 ring-primary/20",
          className
        )}
        style={{ width: size, height: size }}
      >
        {app.name.charAt(0)}
      </span>
    );
  }

  return (
    <Image
      src={app.iconSrc}
      alt={`${app.name} logo`}
      width={size}
      height={size}
      sizes={`${size}px`}
      preload={preload}
      loading={preload ? "eager" : undefined}
      fetchPriority={preload ? "high" : undefined}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
