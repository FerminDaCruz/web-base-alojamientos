# Proyecto Web — [NOMBRE CLIENTE]

Landing page profesional para alojamiento. Generada desde brief de Instagram.

## Regla principal
TODO el contenido editable está en `lib/brand.ts`. Nunca hardcodear texto en componentes.

## Stack
Next.js 15 · Tailwind v3 · shadcn/ui · motion/react · @phosphor-icons/react

## Imágenes
Usar siempre `<PlaceholderImage slot="..." />`. Nunca referenciar archivos de /public directamente.

## Sistema de reservas
Los componentes llaman `bookingService.submit(data)` desde `lib/booking/booking.service.ts`.
Para cambiar la implementación (WhatsApp → API → email), solo tocar `booking.service.ts`.

## Brief del cliente
[PEGAR AQUÍ EL BRIEF GENERADO POR LA APP]

## Instrucciones de diseño
[PEGAR AQUÍ EL PROMPT WEB GENERADO]

## No hacer
- No usar Inter como fuente principal
- No usar purple/violet/blue genérico como acento
- No usar gradientes de IA (mesh, aurora sobre negro)
- No centrar todo el layout
- No usar lucide-react
- No hardcodear texto en componentes
- No referenciar imágenes de /public directamente

## ADR
Ver `docs/adr/` para decisiones arquitectónicas.
