import { WhatsAppBookingService } from "./whatsapp.booking";
// import { ApiBookingService } from "./api.booking";       // REST API
// import { SupabaseBookingService } from "./supabase.booking"; // Supabase

import type { IBookingService } from "./types";

export const bookingService: IBookingService = new WhatsAppBookingService();
