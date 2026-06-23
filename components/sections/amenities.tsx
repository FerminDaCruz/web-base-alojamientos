import type { ComponentType } from "react";
import {
  WifiHigh,
  Coffee,
  Car,
  Waves,
  Sparkle,
  ForkKnife,
  Mountains,
  PawPrint,
  Star,
  Sun,
  Umbrella,
  Bed,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND } from "@/lib/brand";
import { Reveal, RevealGroup } from "@/components/shared/reveal";

type PhosphorIcon = ComponentType<{
  size?: number;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
}>;

const ICON_MAP: Record<string, PhosphorIcon> = {
  WifiHigh,
  Coffee,
  Car,
  Waves,
  Sparkle,
  ForkKnife,
  Mountains,
  PawPrint,
  Star,
  Sun,
  Umbrella,
  Bed,
};

export function Amenities() {
  return (
    <section id="amenities" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          {/* Left — heading */}
          <Reveal>
            <div className="flex flex-col gap-4 lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground text-balance leading-tight">
                Todo lo que necesitás para una estadía perfecta
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed max-w-[38ch]">
                Servicios e instalaciones pensados para que solo te preocupes de disfrutar.
              </p>
            </div>
          </Reveal>

          {/* Right — grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden">
            <RevealGroup staggerDelay={0.06}>
              {BRAND.amenities.map((amenity) => {
                const Icon = ICON_MAP[amenity.icon] ?? Star;
                return (
                  <div
                    key={amenity.label}
                    className="flex flex-col items-start gap-3 bg-card p-5 hover:bg-secondary/30 transition-colors duration-200"
                  >
                    <Icon size={22} weight="light" className="text-primary" />
                    <span className="text-sm text-foreground/80 leading-snug">
                      {amenity.label}
                    </span>
                  </div>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
