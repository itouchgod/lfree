import Image from "next/image";
import type { App } from "@/lib/data/apps";
import { cn } from "@/lib/utils";

interface AppIconProps {
  app: Pick<App, "name" | "iconSrc">;
  size?: number;
  sizes?: string;
  className?: string;
  decorative?: boolean;
}

export function AppIcon({
  app,
  size = 40,
  sizes,
  className,
  decorative = false,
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
      alt={decorative ? "" : app.name}
      width={size}
      height={size}
      sizes={sizes}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
