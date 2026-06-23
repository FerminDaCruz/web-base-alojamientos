import { Users, WifiHigh } from "@phosphor-icons/react/dist/ssr";
import { BRAND } from "@/lib/brand";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function Rooms() {
  return (
    <section id="rooms" className="section-padding bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Habitaciones
            </h2>
            <p className="text-muted-foreground max-w-[48ch]">
              Cada espacio diseñado para tu comodidad y descanso.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BRAND.rooms.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.1}>
              <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-all duration-300 hover:border-border/80 hover:shadow-lg hover:shadow-black/20">
                <div className="overflow-hidden">
                  <PlaceholderImage
                    slot={`room-${i + 1}`}
                    aspectRatio="3/2"
                    className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground text-base">
                      {room.name}
                    </h3>
                    <span className="shrink-0 text-sm font-medium text-primary bg-primary/10 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      {room.price}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {room.description}
                  </p>

                  {/* Meta row */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Users size={13} weight="regular" />
                      {room.capacity} {room.capacity === 1 ? "persona" : "personas"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <WifiHigh size={13} weight="regular" />
                      WiFi incluido
                    </span>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.map((a) => (
                      <span
                        key={a}
                        className="text-xs text-muted-foreground border border-border rounded px-2 py-0.5"
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  <Button asChild variant="outline" size="sm" className="mt-1 w-full">
                    <a href="#booking">Reservar esta habitación</a>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
