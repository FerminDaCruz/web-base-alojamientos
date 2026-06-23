import { Reveal } from "@/components/shared/reveal";
import { BookingForm } from "@/components/booking/booking-form";

export function Booking() {
  return (
    <section id="booking" className="section-padding bg-secondary/20 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          {/* Left — heading */}
          <Reveal>
            <div className="flex flex-col gap-4 lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground text-balance leading-tight">
                Reservá tu estadía
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed max-w-[36ch]">
                Completá el formulario y te contactamos por WhatsApp para confirmar
                disponibilidad y precio final.
              </p>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <div className="bg-card rounded-xl border border-border p-6 md:p-8">
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
