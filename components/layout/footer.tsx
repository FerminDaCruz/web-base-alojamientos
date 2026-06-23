import { InstagramLogo, FacebookLogo, Globe } from "@phosphor-icons/react/dist/ssr";
import { BRAND } from "@/lib/brand";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = [
  { label: "Habitaciones", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Galería", href: "#gallery" },
  { label: "Contacto", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="6" fill="hsl(var(--primary))" />
                <path
                  d="M8 20V12l6-4 6 4v8"
                  stroke="hsl(var(--primary-foreground))"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="11" y="16" width="6" height="4" rx="1" fill="hsl(var(--primary-foreground))" />
              </svg>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[26ch]">
              {BRAND.tagline}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-1">
              {BRAND.social.instagram && (
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <InstagramLogo size={18} />
                </a>
              )}
              {BRAND.social.facebook && (
                <a
                  href={BRAND.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <FacebookLogo size={18} />
                </a>
              )}
              {BRAND.social.tripadvisor && (
                <a
                  href={BRAND.social.tripadvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TripAdvisor"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-widest">
              Navegación
            </p>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-widest">
              Contacto
            </p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>{BRAND.contact.address}</li>
              <li>
                <a
                  href={`tel:${BRAND.contact.phone}`}
                  className="hover:text-foreground transition-colors"
                >
                  {BRAND.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="hover:text-foreground transition-colors"
                >
                  {BRAND.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 opacity-50" />

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground/50">
          <span>
            &copy; {year} {BRAND.name}. Todos los derechos reservados.
          </span>
          <span>{BRAND.location.city}, {BRAND.location.region}</span>
        </div>
      </div>
    </footer>
  );
}
