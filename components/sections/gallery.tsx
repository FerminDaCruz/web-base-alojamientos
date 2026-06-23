import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";

const GALLERY_SLOTS = [
  { slot: "gallery-1", aspectRatio: "4/3", className: "col-span-2 row-span-2" },
  { slot: "gallery-2", aspectRatio: "1/1", className: "" },
  { slot: "gallery-3", aspectRatio: "1/1", className: "" },
  { slot: "gallery-4", aspectRatio: "1/1", className: "" },
  { slot: "gallery-5", aspectRatio: "1/1", className: "" },
  { slot: "gallery-6", aspectRatio: "16/9", className: "col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Galería
            </h2>
            <p className="text-muted-foreground max-w-[44ch]">
              Una mirada a los espacios y experiencias que te esperan.
            </p>
          </div>
        </Reveal>

        {/* Desktop bento grid */}
        <Reveal delay={0.1}>
          <div className="hidden md:grid grid-cols-4 grid-rows-3 gap-3 h-[600px]">
            {GALLERY_SLOTS.map(({ slot, className }) => (
              <div key={slot} className={`overflow-hidden rounded-lg ${className}`}>
                <PlaceholderImage
                  slot={slot}
                  className="h-full w-full"
                  aspectRatio="auto"
                />
              </div>
            ))}
          </div>

          {/* Mobile stack */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {GALLERY_SLOTS.map(({ slot }) => (
              <div key={slot} className="overflow-hidden rounded-lg">
                <PlaceholderImage
                  slot={slot}
                  className="w-full"
                  aspectRatio="1/1"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
