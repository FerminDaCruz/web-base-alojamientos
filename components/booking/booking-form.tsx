"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addDays, differenceInCalendarDays } from "date-fns";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { BRAND } from "@/lib/brand";
import { BOOKING_CONFIG } from "@/lib/booking-config";
import { bookingService } from "@/lib/booking/booking.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z
  .object({
    guestName: z.string().min(2, "Ingresá tu nombre completo"),
    guestEmail: z.string().email("Email inválido"),
    guestPhone: z.string().min(8, "Ingresá un teléfono válido"),
    roomName: z.string().min(1, "Seleccioná una habitación"),
    checkIn: z.string().min(1, "Seleccioná fecha de entrada"),
    checkOut: z.string().min(1, "Seleccioná fecha de salida"),
    guests: z.coerce.number().min(1).max(10),
    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.checkIn || !data.checkOut) return true;
      const diff = differenceInCalendarDays(
        new Date(data.checkOut),
        new Date(data.checkIn)
      );
      return diff >= BOOKING_CONFIG.minNights;
    },
    {
      message: `La estadía mínima es de ${BOOKING_CONFIG.minNights} noches`,
      path: ["checkOut"],
    }
  )
  .refine(
    (data) => {
      if (!data.checkIn) return true;
      const diff = differenceInCalendarDays(
        new Date(data.checkIn),
        new Date()
      );
      return diff >= BOOKING_CONFIG.minNoticeHours / 24;
    },
    {
      message: `Reservá con al menos ${BOOKING_CONFIG.minNoticeHours} horas de anticipación`,
      path: ["checkIn"],
    }
  );

type FormValues = z.infer<typeof schema>;

const today = new Date();
const minCheckIn = addDays(today, Math.ceil(BOOKING_CONFIG.minNoticeHours / 24));
const maxDate = addDays(today, BOOKING_CONFIG.advanceBookingDays);

function toInputDate(d: Date) {
  return d.toISOString().split("T")[0];
}

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 2 },
  });

  const checkInValue = watch("checkIn");

  async function onSubmit(data: FormValues) {
    setStatus("loading");
    try {
      const result = await bookingService.submit({
        guestName: data.guestName,
        guestEmail: data.guestEmail,
        guestPhone: data.guestPhone,
        roomName: data.roomName,
        checkIn: new Date(data.checkIn),
        checkOut: new Date(data.checkOut),
        guests: data.guests,
        notes: data.notes,
      });

      if (result.success) {
        setStatus("success");
      } else {
        setErrorMsg(result.message ?? "Ocurrió un error. Intentá de nuevo.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Ocurrió un error inesperado. Intentá de nuevo.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <CheckCircle size={40} weight="fill" className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">
          Solicitud enviada
        </h3>
        <p className="text-sm text-muted-foreground max-w-[36ch]">
          Te redirigimos a WhatsApp para confirmar tu reserva. Si no se abrió
          automáticamente, escribinos al {BRAND.contact.phone}.
        </p>
        <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
          Nueva consulta
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Row 1: name + email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="guestName">Nombre completo</Label>
          <Input
            id="guestName"
            placeholder="Valentina Rossi"
            {...register("guestName")}
          />
          {errors.guestName && (
            <p className="text-xs text-red-400">{errors.guestName.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="guestEmail">Email</Label>
          <Input
            id="guestEmail"
            type="email"
            placeholder="valentina@email.com"
            {...register("guestEmail")}
          />
          {errors.guestEmail && (
            <p className="text-xs text-red-400">{errors.guestEmail.message}</p>
          )}
        </div>
      </div>

      {/* Row 2: phone + room */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="guestPhone">Teléfono</Label>
          <Input
            id="guestPhone"
            type="tel"
            placeholder="+54 9 299 000-0000"
            {...register("guestPhone")}
          />
          {errors.guestPhone && (
            <p className="text-xs text-red-400">{errors.guestPhone.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="roomName">Habitación</Label>
          <Select onValueChange={(v) => setValue("roomName", v)}>
            <SelectTrigger id="roomName">
              <SelectValue placeholder="Seleccioná una habitación" />
            </SelectTrigger>
            <SelectContent>
              {BRAND.rooms.map((room) => (
                <SelectItem key={room.name} value={room.name}>
                  {room.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.roomName && (
            <p className="text-xs text-red-400">{errors.roomName.message}</p>
          )}
        </div>
      </div>

      {/* Row 3: dates + guests */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="checkIn">Check-in</Label>
          <Input
            id="checkIn"
            type="date"
            min={toInputDate(minCheckIn)}
            max={toInputDate(maxDate)}
            {...register("checkIn")}
          />
          {errors.checkIn && (
            <p className="text-xs text-red-400">{errors.checkIn.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="checkOut">Check-out</Label>
          <Input
            id="checkOut"
            type="date"
            min={
              checkInValue
                ? toInputDate(addDays(new Date(checkInValue), BOOKING_CONFIG.minNights))
                : toInputDate(addDays(minCheckIn, BOOKING_CONFIG.minNights))
            }
            max={toInputDate(maxDate)}
            {...register("checkOut")}
          />
          {errors.checkOut && (
            <p className="text-xs text-red-400">{errors.checkOut.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="guests">Huéspedes</Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={10}
            {...register("guests")}
          />
          {errors.guests && (
            <p className="text-xs text-red-400">{errors.guests.message}</p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes">
          Notas adicionales{" "}
          <span className="text-muted-foreground/50 font-normal">(opcional)</span>
        </Label>
        <Textarea
          id="notes"
          placeholder="Pedidos especiales, hora estimada de llegada, etc."
          {...register("notes")}
        />
      </div>

      {/* Error */}
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <WarningCircle size={16} />
          {errorMsg}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto sm:self-start mt-1"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Enviando..." : "Consultar disponibilidad"}
      </Button>

      <p className="text-xs text-muted-foreground/50">
        Al confirmar, serás redirigido a WhatsApp para completar la reserva.
      </p>
    </form>
  );
}
