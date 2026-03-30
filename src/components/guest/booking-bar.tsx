"use client";

import { ButtonLink } from "@/components/ui/button";
import { useBookingStore } from "@/lib/store/booking-store";

export function BookingBar() {
  const draft = useBookingStore();

  return (
    <div className="absolute inset-x-0 -bottom-8 z-20 mx-auto w-[88%] rounded-xl border border-[#b89249]/40 bg-[linear-gradient(180deg,#d7b56d_0%,#c39b4e_100%)] p-4 shadow-[0_20px_45px_rgba(0,0,0,0.25)]">
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_0.8fr_auto]">
        <label className="space-y-1 text-[11px] font-medium text-white/90">
          <span className="block">Check-in</span>
          <input
            type="datetime-local"
            value={draft.checkIn}
            onChange={(event) => draft.setDraft({ checkIn: event.target.value })}
            className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-sm text-[#1f242b] outline-none"
          />
        </label>
        <label className="space-y-1 text-[11px] font-medium text-white/90">
          <span className="block">Check-out</span>
          <input
            type="datetime-local"
            value={draft.checkOut}
            onChange={(event) => draft.setDraft({ checkOut: event.target.value })}
            className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-sm text-[#1f242b] outline-none"
          />
        </label>
        <label className="space-y-1 text-[11px] font-medium text-white/90">
          <span className="block">Guests</span>
          <select
            value={`${draft.adults}-${draft.children}`}
            onChange={(event) => {
              const [adults, children] = event.target.value.split("-").map(Number);
              draft.setDraft({ adults, children });
            }}
            className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-sm text-[#1f242b] outline-none"
          >
            <option value="1-0">1 Adult</option>
            <option value="2-0">2 Adults</option>
            <option value="2-1">2 Adults, 1 Child</option>
            <option value="3-1">3 Adults, 1 Child</option>
          </select>
        </label>
        <div className="flex items-end">
          <ButtonLink
            href="#reservation-form"
            className="h-[42px] w-full bg-[#1f242b] px-6 text-[12px] tracking-[0.18em] text-white shadow-none"
          >
            BOOK NOW
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
