export const BRAND = {
  name: "NOMBRE DEL ALOJAMIENTO",
  tagline: "TAGLINE PRINCIPAL",
  description:
    "Descripción del alojamiento. Contá qué hace especial a este lugar, su historia y propuesta de valor para los huéspedes.",
  category: "Hotel" as "Hotel" | "Hostería" | "Lodge" | "Cabaña",

  contact: {
    phone: "+54 9 299 000-0000",
    email: "contacto@alojamiento.com",
    address: "Calle Falsa 123, Ciudad, Provincia",
    instagram: "@alojamiento",
    whatsapp: "5492990000000",
  },

  location: {
    city: "CIUDAD",
    region: "PROVINCIA / REGIÓN",
    mapEmbedUrl: "",
  },

  hero: {
    headline: "Tu refugio en la naturaleza",
    subheadline: "Experiencias únicas rodeadas de paisajes que no olvidarás.",
    cta: "Reservar ahora",
    ctaSecondary: "Ver habitaciones",
  },

  rooms: [
    {
      name: "Habitación Estándar",
      description:
        "Espacio cómodo y funcional con todo lo necesario para un descanso perfecto.",
      capacity: 2,
      price: "$15.000 / noche",
      amenities: ["WiFi", "Desayuno", "Aire acondicionado"],
    },
    {
      name: "Suite Premium",
      description:
        "Amplia suite con vista panorámica, jacuzzi privado y atención personalizada.",
      capacity: 2,
      price: "$28.000 / noche",
      amenities: ["WiFi", "Desayuno", "Jacuzzi", "Vista panorámica"],
    },
    {
      name: "Cabaña Familiar",
      description:
        "Ideal para familias. Cocina equipada, dos dormitorios y espacio de juegos.",
      capacity: 4,
      price: "$35.000 / noche",
      amenities: ["WiFi", "Cocina", "Parrilla", "Jardín privado"],
    },
  ],

  amenities: [
    { label: "WiFi gratuito", icon: "WifiHigh" },
    { label: "Desayuno incluido", icon: "Coffee" },
    { label: "Estacionamiento", icon: "Car" },
    { label: "Piscina", icon: "Waves" },
    { label: "Spa & Wellness", icon: "Sparkle" },
    { label: "Restaurante", icon: "ForkKnife" },
    { label: "Excursiones", icon: "Mountains" },
    { label: "Pet friendly", icon: "PawPrint" },
  ],

  stats: [
    { value: "12+", label: "años de experiencia" },
    { value: "1.200+", label: "huéspedes felices" },
    { value: "4.9", label: "rating promedio" },
  ],

  testimonials: [
    {
      name: "Valentina Rossi",
      text: "Una experiencia increíble. El lugar es hermoso y el equipo te hace sentir como en casa desde el primer momento.",
      rating: 5,
      origin: "Buenos Aires",
    },
    {
      name: "Martín Guerrero",
      text: "Las vistas son espectaculares. Volvería mil veces. La atención al detalle marca una diferencia enorme.",
      rating: 5,
      origin: "Córdoba",
    },
    {
      name: "Sofía Mendez",
      text: "Perfecto para desconectarse. Las instalaciones son de primera y el desayuno es impresionante.",
      rating: 5,
      origin: "Rosario",
    },
  ],

  colors: {
    primary: "hsl(25 20% 92%)",
    background: "hsl(240 6% 10%)",
  },

  social: {
    instagram: "https://instagram.com/alojamiento",
    facebook: "https://facebook.com/alojamiento",
    tripadvisor: "https://tripadvisor.com/alojamiento",
  },
} as const;

export type Room = (typeof BRAND.rooms)[number];
export type Amenity = (typeof BRAND.amenities)[number];
export type Testimonial = (typeof BRAND.testimonials)[number];
export type Stat = (typeof BRAND.stats)[number];
