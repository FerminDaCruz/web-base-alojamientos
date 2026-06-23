import {
  Phone,
  Envelope,
  MapPin,
  InstagramLogo,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND } from "@/lib/brand";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";
import { BOOKING_CONFIG } from "@/lib/booking-config";

export function Contact() {
  const checkIn = `${BOOKING_CONFIG.checkInHour}:00 hs`;
  const checkOut = `${BOOKING_CONFIG.checkOutHour}:00 hs`;

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Cómo llegar
            </h2>
            <p className="text-muted-foreground max-w-[44ch]">
              Encontranos y ponete en contacto cuando quieras.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Map placeholder */}
          <Reveal direction="left">
            {BRAND.location.mapEmbedUrl ? (
              <iframe
                src={BRAND.location.mapEmbedUrl}
                className="w-full rounded-lg border border-border"
                style={{ aspectRatio: "4/3" }}
                loading="lazy"
                title={`Mapa de ${BRAND.name}`}
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <PlaceholderImage
                slot="map"
                className="w-full rounded-lg"
                aspectRatio="4/3"
              />
            )}
          </Reveal>

          {/* Contact details */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6">
              {/* Contact items */}
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: MapPin,
                    label: "Dirección",
                    value: BRAND.contact.address,
                    href: undefined,
                  },
                  {
                    icon: Phone,
                    label: "Teléfono",
                    value: BRAND.contact.phone,
                    href: `tel:${BRAND.contact.phone}`,
                  },
                  {
                    icon: Envelope,
                    label: "Email",
                    value: BRAND.contact.email,
                    href: `mailto:${BRAND.contact.email}`,
                  },
                  {
                    icon: InstagramLogo,
                    label: "Instagram",
                    value: BRAND.contact.instagram,
                    href: BRAND.social.instagram,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary">
                      <Icon size={16} className="text-muted-foreground" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-muted-foreground/60 uppercase tracking-wider">
                        {label}
                      </span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm text-foreground hover:text-primary transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm text-foreground">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Check-in / check-out */}
              <div className="rounded-lg border border-border bg-background p-5 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">
                  <Clock size={13} />
                  Horarios
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Check-in</span>
                    <span className="text-lg font-semibold text-foreground">
                      {checkIn}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Check-out</span>
                    <span className="text-lg font-semibold text-foreground">
                      {checkOut}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground border-t border-border pt-3">
                  Estadía mínima {BOOKING_CONFIG.minNights} noches. Reserva con al menos{" "}
                  {BOOKING_CONFIG.minNoticeHours} horas de anticipación.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
