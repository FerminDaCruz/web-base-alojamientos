import { format } from "date-fns";
import { es } from "date-fns/locale";
import { BRAND } from "@/lib/brand";
import type { BookingRequest, BookingResult, IBookingService } from "./types";

export class WhatsAppBookingService implements IBookingService {
  async submit(request: BookingRequest): Promise<BookingResult> {
    const checkIn = format(request.checkIn, "dd/MM/yyyy", { locale: es });
    const checkOut = format(request.checkOut, "dd/MM/yyyy", { locale: es });

    const message = [
      `*Nueva solicitud de reserva - ${BRAND.name}*`,
      "",
      `*Habitación:* ${request.roomName}`,
      `*Check-in:* ${checkIn}`,
      `*Check-out:* ${checkOut}`,
      `*Huéspedes:* ${request.guests}`,
      "",
      `*Nombre:* ${request.guestName}`,
      `*Email:* ${request.guestEmail}`,
      `*Teléfono:* ${request.guestPhone}`,
      ...(request.notes ? ["", `*Notas:* ${request.notes}`] : []),
    ].join("\n");

    const number = BRAND.contact.whatsapp.replace(/\D/g, "");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
    return { success: true, message: "Redirigiendo a WhatsApp..." };
  }
}
