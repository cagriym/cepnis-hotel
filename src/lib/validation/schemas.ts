import { z } from "zod";

export const loginSchema = z.object({
  role: z.enum(["business_admin", "developer", "super_admin"]),
  email: z.email("Gecerli bir e-posta girin."),
});

export const reservationSchema = z
  .object({
    roomId: z.string().min(1, "Oda secimi zorunludur."),
    guestName: z.string().min(2, "Ad soyad zorunludur."),
    guestEmail: z.email("Gecerli bir e-posta girin."),
    guestPhone: z.string().min(6, "Telefon zorunludur."),
    notes: z.string().max(300).optional().default(""),
    adults: z.coerce.number().int().min(1).max(6),
    children: z.coerce.number().int().min(0).max(4),
    checkIn: z.string().min(1),
    checkOut: z.string().min(1),
  })
  .superRefine((value, context) => {
    if (new Date(value.checkIn) >= new Date(value.checkOut)) {
      context.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Check-out, check-in tarihinden sonra olmalidir.",
      });
    }
  });

export const manualReservationSchema = reservationSchema.extend({
  status: z.enum(["pending", "confirmed"]).default("confirmed"),
});

export const availabilityBlockSchema = z
  .object({
    roomId: z.string().min(1),
    startAt: z.string().min(1),
    endAt: z.string().min(1),
    type: z.enum(["blocked", "maintenance", "hold"]),
    reason: z.string().min(3).max(200),
  })
  .superRefine((value, context) => {
    if (new Date(value.startAt) >= new Date(value.endAt)) {
      context.addIssue({
        code: "custom",
        path: ["endAt"],
        message: "Bitis tarihi baslangictan sonra olmalidir.",
      });
    }
  });

export const roomStatusSchema = z.object({
  roomId: z.string().min(1),
  status: z.enum(["active", "maintenance", "hidden"]),
});

export const roleUpdateSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["business_admin", "developer", "super_admin"]),
});

export const settingsUpdateSchema = z.object({
  minStayHours: z.coerce.number().int().min(1).max(72),
  maxAdvanceDays: z.coerce.number().int().min(7).max(365),
  checkInLeadHours: z.coerce.number().int().min(0).max(24),
});
