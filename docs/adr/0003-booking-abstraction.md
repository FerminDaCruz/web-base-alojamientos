# ADR 0003: Capa de servicio abstracta para el sistema de reservas

**Status:** Accepted

## Context

Los clientes de alojamiento tienen necesidades de reserva muy distintas: algunos solo quieren un formulario que mande un WhatsApp, otros tienen sistemas PMS (Property Management System) con API, y otros prefieren email o Supabase. El template debe acomodar todos estos casos sin que el freelancer tenga que reescribir los componentes de UI cada vez.

## Decision

Separar el sistema de reservas en tres capas:

1. **`lib/booking/types.ts`** — interfaces del dominio (`BookingRequest`, `BookingResult`, `IBookingService`). Nunca cambian.
2. **`lib/booking/booking.service.ts`** — exporta una instancia única del servicio activo. Para cambiar de implementación, se modifica solo esta línea.
3. **`lib/booking/whatsapp.booking.ts`** — implementación demo que redirige a WhatsApp. Lista para producción en el 80% de los casos de clientes pequeños.

Los componentes de UI solo conocen `bookingService.submit(data)` y el tipo `BookingResult`. No saben nada sobre WhatsApp, APIs ni emails.

## Consequences

**Pros:**
- Cambiar de WhatsApp a una API REST requiere: crear `api.booking.ts` + cambiar una línea en `booking.service.ts`. Los formularios no se tocan.
- La implementación de WhatsApp funciona sin backend, sin base de datos, sin costo mensual. Ideal para el cliente que recién arranca.
- El contrato `IBookingService` actúa como documentación viva: cualquier nueva implementación sabe exactamente qué métodos debe tener.
- Testeable: se puede mockear `IBookingService` en tests sin instanciar `WhatsAppBookingService`.

**Contras:**
- Una capa de indirección extra que puede sorprender a devs juniors que buscan el código de envío directo en el formulario.
- `WhatsAppBookingService` usa `window.open`, lo que requiere `"use client"` en la cadena de llamada.

## Alternatives Considered

- **Implementación directa en el componente:** El formulario llama a `window.open(...)` directamente. Simple, pero imposible de cambiar sin tocar el componente.
- **Server Actions de Next.js:** Más moderno, pero requiere configurar un backend mínimo incluso para el caso WhatsApp. Agrega complejidad para el cliente más simple.
- **API Route de Next.js:** Mismo problema: infraestructura para un caso de uso que no la necesita.
