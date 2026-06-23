# ADR 0002: Usar Tailwind v3 + shadcn/ui para estilos y componentes

**Status:** Accepted

## Context

El template debe ser altamente personalizable por cliente (colores, bordes, tipografía) sin que el freelancer tenga que reescribir lógica de componentes. Al mismo tiempo, los componentes de formulario y UI deben cumplir accesibilidad (WCAG AA) desde el primer día.

## Decision

Usar **Tailwind CSS v3** con CSS variables para theming, y **shadcn/ui** como fuente de componentes primitivos accesibles (construidos sobre Radix UI).

Regla: ningún componente shadcn/ui se usa en estado default. Todos son adaptados al sistema de diseño del template (bordes, colores, radios, tipografía).

## Consequences

**Pros:**
- CSS variables en `:root` permiten cambiar el tema completo tocando solo `globals.css` y `brand.ts`
- shadcn/ui entrega el código fuente al proyecto: sin lock-in de versiones ni breaking changes inesperados
- Radix UI bajo el capó garantiza accesibilidad de teclado, ARIA y focus management en Select, Dialog, Popover
- Tailwind v3 es el estándar de facto en proyectos Next.js de agencia en la región
- `cn()` con `clsx` + `tailwind-merge` evita conflictos de clases en componentes reutilizables

**Contras:**
- Tailwind v3 (no v4): se optó por v3 para máxima compatibilidad con el ecosistema de plugins actual (`tailwindcss-animate`)
- El HTML generado tiene clases largas; requiere disciplina de nomenclatura en componentes custom
- shadcn/ui no es una librería instalable: cada componente se copia al proyecto, lo que implica mantenerlo manualmente

## Alternatives Considered

- **Tailwind v4 puro:** La migración de sintaxis (sin `tailwind.config.ts`, nuevo sistema de plugins) agrega fricción en proyectos de agencia que mezclan devs con distinto nivel de experiencia.
- **CSS Modules:** Mayor control, pero sin theming por variables y sin utilidades de Tailwind, el tiempo de desarrollo se triplica.
- **Chakra UI / MUI:** Componentes en estado default tienen una estética genérica difícil de personalizar. El CSS-in-JS introduce overhead de runtime innecesario.
