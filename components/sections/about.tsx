import { BRAND } from "@/lib/brand";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal, RevealGroup } from "@/components/shared/reveal";

export function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <Reveal direction="left">
            <div className="relative">
              <PlaceholderImage
                slot="about-main"
                className="w-full rounded-lg"
                aspectRatio="4/5"
              />
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-card border border-border rounded-lg px-5 py-4 shadow-xl">
                <span className="block text-2xl font-semibold text-foreground">
                  {BRAND.stats[0].value}
                </span>
                <span className="text-xs text-muted-foreground mt-0.5 block">
                  {BRAND.stats[0].label}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div className="flex flex-col gap-8 lg:pl-4">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground text-balance leading-tight">
                Un lugar donde cada detalle importa
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-base text-muted-foreground leading-relaxed max-w-[52ch]">
                {BRAND.description}
              </p>
            </Reveal>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-8 mt-2">
              <RevealGroup staggerDelay={0.1}>
                {BRAND.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="text-2xl font-semibold text-foreground">
                      {stat.value}
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </RevealGroup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
