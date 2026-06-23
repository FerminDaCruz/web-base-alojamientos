# ADR 0001: Usar Next.js 15 con App Router

**Status:** Accepted

## Context

El template necesita ser clonado y desplegado rápidamente por agencias y freelancers que trabajan con clientes de alojamiento. Debe soportar SEO, rendimiento óptimo, y una DX familiar para la mayoría de los desarrolladores front-end del ecosistema React.

## Decision

Usar **Next.js 15 con App Router** y TypeScript estricto como base del proyecto.

## Consequences

**Pros:**
- Server Components por defecto: menos JavaScript en el cliente, mejor LCP
- Metadata API integrada: títulos y descriptions desde `lib/brand.ts` sin configuración extra
- Despliegue trivial en Vercel, el destino más común para proyectos de agencia
- App Router alinea el template con el futuro del ecosistema React (RSC, Server Actions)
- TypeScript estricto atrapa errores al refactorizar `brand.ts` antes de llegar a producción

**Contras:**
- Curva de aprendizaje para devs que solo conocen Pages Router
- Componentes con interactividad (`motion/react`, formularios) requieren `"use client"` explícito
- Next.js 15 requiere Node.js 18.18+ en el entorno de build

## Alternatives Considered

- **Astro:** Excelente para sitios estáticos, pero la integración con react-hook-form y motion/react agrega fricción innecesaria.
- **Vite + React SPA:** Sin SSR ni metadata automática. SEO degradado para landing pages de alojamiento donde Google indexa directamente.
- **Remix:** App Router de Next.js cubre los mismos casos de uso con mayor adopción en el mercado argentino/latinoamericano de agencias.
