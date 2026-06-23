import { Star } from "@phosphor-icons/react/dist/ssr";
import { BRAND } from "@/lib/brand";
import { Reveal } from "@/components/shared/reveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          weight={i < rating ? "fill" : "regular"}
          className={i < rating ? "text-primary" : "text-border"}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Lo que dicen nuestros huéspedes
            </h2>
            <p className="text-muted-foreground max-w-[44ch]">
              Experiencias reales de quienes eligieron quedarse con nosotros.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND.testimonials.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.1}>
              <blockquote className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 h-full">
                <StarRating rating={testimonial.rating} />

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <footer className="flex items-center gap-3 border-t border-border pt-4">
                  <div
                    className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-foreground shrink-0"
                    aria-hidden="true"
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="flex flex-col gap-0">
                    <cite className="not-italic text-sm font-medium text-foreground">
                      {testimonial.name}
                    </cite>
                    <span className="text-xs text-muted-foreground">
                      {testimonial.origin}
                    </span>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
