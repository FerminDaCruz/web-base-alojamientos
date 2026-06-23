"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react";
import { BRAND } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] grid grid-cols-1 lg:grid-cols-2"
    >
      {/* Left — content */}
      <div className="relative z-10 flex flex-col justify-end pb-16 pt-32 px-4 sm:px-8 lg:px-12 xl:px-16 bg-background lg:bg-transparent">
        {/* Gradient overlay on mobile */}
        <div className="absolute inset-0 lg:hidden bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />

        <div className="relative flex flex-col gap-6 max-w-lg">
          <motion.p
            {...fadeUp(0.1)}
            className="text-xs font-mono text-muted-foreground/70 uppercase tracking-[0.2em]"
          >
            {BRAND.category} &middot; {BRAND.location.city}
          </motion.p>

          <motion.h1
            {...fadeUp(0.2)}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
          >
            {BRAND.hero.headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.32)}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[38ch]"
          >
            {BRAND.hero.subheadline}
          </motion.p>

          <motion.div {...fadeUp(0.44)} className="flex items-center gap-3 pt-2">
            <Button asChild size="lg">
              <a href="#booking">{BRAND.hero.cta}</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#rooms">{BRAND.hero.ctaSecondary}</a>
            </Button>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          {...fadeUp(0.56)}
          className="relative mt-12 flex items-center gap-8 border-t border-border/40 pt-8"
        >
          {BRAND.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="text-xl font-semibold text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right — image */}
      <div className="absolute inset-0 lg:relative lg:inset-auto">
        <PlaceholderImage
          slot="hero"
          className="h-full w-full"
          aspectRatio="auto"
        />
        {/* Dark scrim on desktop */}
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-background/20 to-transparent pointer-events-none" />
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Ver más"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden lg:flex flex-col items-center gap-1 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}
