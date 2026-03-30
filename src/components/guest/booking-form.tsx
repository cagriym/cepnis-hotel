"use client";

import { useActionState } from "react";
import { createGuestReservationAction } from "@/lib/actions/booking-actions";
import { initialFormState } from "@/lib/actions/form-state";
import { useBookingStore } from "@/lib/store/booking-store";
import type { Room } from "@/lib/types/domain";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function BookingForm({ rooms }: { rooms: Room[] }) {
  const [state, formAction] = useActionState(createGuestReservationAction, initialFormState);
  const draft = useBookingStore();

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Oda</span>
          <select
            name="roomId"
            value={draft.roomId}
            onChange={(event) => draft.setDraft({ roomId: event.target.value })}
            className="w-full rounded-xl border border-[#eadfc7] bg-white px-4 py-3 text-sm text-[#111827] outline-none"
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Misafir Adi</span>
          <Input name="guestName" placeholder="Ad Soyad" required />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Check-in</span>
          <Input
            name="checkIn"
            type="datetime-local"
            value={draft.checkIn}
            onChange={(event) => draft.setDraft({ checkIn: event.target.value })}
            required
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Check-out</span>
          <Input
            name="checkOut"
            type="datetime-local"
            value={draft.checkOut}
            onChange={(event) => draft.setDraft({ checkOut: event.target.value })}
            required
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">E-posta</span>
          <Input name="guestEmail" type="email" placeholder="ornek@alan.com" required />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Telefon</span>
          <Input name="guestPhone" placeholder="+90 5xx xxx xx xx" required />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Yetiskin</span>
          <Input
            name="adults"
            type="number"
            min={1}
            max={6}
            value={draft.adults}
            onChange={(event) => draft.setDraft({ adults: Number(event.target.value) })}
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-medium text-[#4b5563]">Cocuk</span>
          <Input
            name="children"
            type="number"
            min={0}
            max={4}
            value={draft.children}
            onChange={(event) => draft.setDraft({ children: Number(event.target.value) })}
          />
        </label>
      </div>
      <label className="space-y-2 text-sm">
        <span className="font-medium text-[#4b5563]">Talep notu</span>
        <Textarea name="notes" placeholder="Transfer, erken giris, ozel kutlama vb." />
      </label>
      <FormMessage state={state} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <SubmitButton
          label="Rezervasyon Talebi Olustur"
          pendingLabel="Musaitlik Dogrulaniyor..."
          className="flex-1"
        />
        <Button
          type="button"
          variant="secondary"
          className="flex-1 border border-[#eadfc7] bg-white"
          onClick={() =>
            draft.setDraft({
              roomId: "room-102",
              checkIn: "2026-03-31T14:00",
              checkOut: "2026-04-01T11:00",
              adults: 2,
              children: 0,
            })
          }
        >
          Demo Araligi Yukle
        </Button>
      </div>
    </form>
  );
}
