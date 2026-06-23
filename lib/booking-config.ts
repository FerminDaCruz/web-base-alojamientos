export const BOOKING_CONFIG = {
  availableDays: [0, 1, 2, 3, 4, 5, 6] as number[],
  minNights: 2,
  maxNights: 30,
  advanceBookingDays: 90,
  minNoticeHours: 48,
  checkInHour: 14,
  checkOutHour: 10,
} as const;
