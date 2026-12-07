import Image from "next/image";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function SiteLogo({ size = 32, className, priority }: SiteLogoProps) {
  const width = Math.round(size * 3.18);

  return (
    <Image
      src="/brand/lfreelogo.png"
      alt="LFree"
      width={width}
      height={size}
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      className={cn("object-contain", className)}
    />
  );
}
