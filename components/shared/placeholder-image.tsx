"use client";

import { Image } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  slot: string;
  className?: string;
  aspectRatio?: string;
}

export function PlaceholderImage({
  slot,
  className,
  aspectRatio = "16/9",
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-muted",
        className
      )}
      style={{ aspectRatio }}
      aria-label={`Imagen: ${slot}`}
    >
      <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
        <Image size={32} weight="thin" />
        {process.env.NODE_ENV === "development" && (
          <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
            {slot}
          </span>
        )}
      </div>
    </div>
  );
}
