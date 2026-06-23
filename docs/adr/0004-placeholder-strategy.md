# ADR 0004: Componente PlaceholderImage en lugar de imágenes reales

**Status:** Accepted

## Context

El template se entrega sin imágenes del cliente. Las opciones son: usar imágenes de stock externas (Unsplash, Picsum), incluir una imagen placeholder genérica en `/public`, o crear un componente que marque los slots de imagen sin depender de archivos externos ni URLs.

## Decision

Crear `components/shared/placeholder-image.tsx`: un componente React que renderiza un `<div>` con fondo `bg-muted`, proporciones correctas vía `aspectRatio`, y el ícono `Image` de `@phosphor-icons/react` centrado.

En `NODE_ENV === "development"`, el componente muestra el nombre del slot (ej: `"hero"`, `"room-1"`, `"gallery-3"`) para que el freelancer sepa exactamente qué imagen va dónde.

Todos los slots de imagen en todos los componentes usan exclusivamente `<PlaceholderImage />`. Ningún componente referencia archivos en `/public` ni URLs externas.

## Consequences

**Pros:**
- El template funciona sin conexión a internet y sin archivos de imagen. `npm run dev` produce una página completa e inspeccionable.
- El freelancer ve exactamente qué slot corresponde a qué sección durante el desarrollo, sin tener que deducirlo del código.
- Cuando el cliente entrega las fotos, el freelancer solo reemplaza `<PlaceholderImage />` por `<Image />` de `next/image` con el `src` correspondiente. Un cambio puntual, sin buscar strings mágicos.
- Evita depender de servicios externos (Picsum, Unsplash) que pueden cambiar URLs, caerse, o tener restricciones de uso en producción.
- Sin imágenes reales, no hay riesgo de entregar accidentalmente un sitio con fotos de stock sin licencia al cliente.

**Contras:**
- El template se ve visualmente incompleto hasta que el cliente entrega las fotos. Para demos o presentaciones se puede agregar temporalmente una URL de Picsum sin commitearla.
- El componente no soporta lazy loading ni `srcset` porque no hay imagen real. Eso se gana automáticamente al reemplazarlo por `next/image`.

## Alternatives Considered

- **Imagen de stock en `/public/images/placeholder.jpg`:** Requiere que todos los componentes apunten al mismo archivo. Si el freelancer olvida reemplazar uno, el sitio va a producción con la imagen genérica.
- **URLs de Picsum con seed descriptivo:** Funciona, pero genera dependencia de red en desarrollo y en la build. Un Picsum con el seed equivocado puede devolver una imagen completamente irrelevante para el slot.
- **SVG inline como placeholder:** Más complejo de mantener y no comunica las proporciones correctas de cada slot.
