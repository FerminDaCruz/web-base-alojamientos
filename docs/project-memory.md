# Project Memory

Template base para webs de alojamiento. Ver `CLAUDE.md` para reglas de uso.

## Decisiones clave

| Área | Decisión | ADR |
|------|----------|-----|
| Framework | Next.js 15 App Router + TypeScript estricto | 0001 |
| Estilos | Tailwind v3 + shadcn/ui personalizado | 0002 |
| Reservas | Capa de servicio abstracta (`IBookingService`) | 0003 |
| Imágenes | `<PlaceholderImage slot="..." />` en todos los slots | 0004 |

## Flujo de adaptación por cliente

1. Clonar repo
2. Editar `lib/brand.ts` con datos del cliente
3. Reemplazar `<PlaceholderImage />` por `<Image />` con fotos reales
4. (Opcional) Cambiar implementación de reservas en `lib/booking/booking.service.ts`
5. Desplegar en Vercel

## Iconos permitidos

Solo `@phosphor-icons/react`. Importar SSR-safe desde `@phosphor-icons/react/dist/ssr`
en Server Components, y desde `@phosphor-icons/react` en Client Components.

## Convenciones de animación

- `<Reveal />` y `<RevealGroup />` en `components/shared/reveal.tsx` para scroll reveals
- Siempre wrappear con `useReducedMotion()` — ya está incluido en los componentes shared
- Motion isolada en Client Components (`"use client"`) como hojas del árbol
