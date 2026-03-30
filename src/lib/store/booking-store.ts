"use client";

import { create } from "zustand";
import type { BookingDraft } from "@/lib/types/domain";

interface BookingStore extends BookingDraft {
  setDraft: (draft: Partial<BookingDraft>) => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
  roomId: "room-102",
  checkIn: "2026-03-31T14:00",
  checkOut: "2026-04-01T11:00",
  adults: 2,
  children: 0,
  setDraft: (draft) => set((state) => ({ ...state, ...draft })),
}));
