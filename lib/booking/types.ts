export interface BookingRequest {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomName: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  notes?: string;
}

export interface BookingResult {
  success: boolean;
  message?: string;
}

export interface IBookingService {
  submit(request: BookingRequest): Promise<BookingResult>;
}
