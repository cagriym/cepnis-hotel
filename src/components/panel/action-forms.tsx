"use client";

import { useActionState } from "react";
import {
  createAvailabilityBlockAction,
  createManualReservationAction,
  updateRoomStatusAction,
  updateSystemSettingsAction,
  updateUserRoleAction,
} from "@/lib/actions/booking-actions";
import { initialFormState } from "@/lib/actions/form-state";
import type { PlatformUser, Room, SystemSettings } from "@/lib/types/domain";
import { FormMessage } from "@/components/ui/form-message";
import { Input, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function ManualReservationForm({ rooms }: { rooms: Room[] }) {
  const [state, action] = useActionState(createManualReservationAction, initialFormState);

  return (
    <form action={action} className="grid gap-4 lg:grid-cols-2">
      <label className="space-y-2 text-sm">
        <span>Oda</span>
        <select name="roomId" className="w-full rounded-2xl bg-[var(--color-surface-low)] px-4 py-3">
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-2 text-sm">
        <span>Durum</span>
        <select name="status" className="w-full rounded-2xl bg-[var(--color-surface-low)] px-4 py-3">
          <option value="confirmed">confirmed</option>
          <option value="pending">pending</option>
        </select>
      </label>
      <Input name="guestName" placeholder="Misafir adı" required />
      <Input name="guestEmail" type="email" placeholder="misafir@ornek.com" required />
      <Input name="guestPhone" placeholder="+90..." required />
      <Input name="adults" type="number" min={1} max={6} defaultValue={2} />
      <Input name="children" type="number" min={0} max={4} defaultValue={0} />
      <Input name="checkIn" type="datetime-local" defaultValue="2026-04-02T14:00" required />
      <Input name="checkOut" type="datetime-local" defaultValue="2026-04-03T11:00" required />
      <div className="lg:col-span-2">
        <Textarea name="notes" placeholder="Özel notlar" />
      </div>
      <div className="lg:col-span-2">
        <FormMessage state={state} />
      </div>
      <div className="lg:col-span-2">
        <SubmitButton label="Manuel Rezervasyon Kaydet" pendingLabel="Kaydediliyor..." />
      </div>
    </form>
  );
}

export function AvailabilityBlockForm({ rooms }: { rooms: Room[] }) {
  const [state, action] = useActionState(createAvailabilityBlockAction, initialFormState);

  return (
    <form action={action} className="grid gap-4 lg:grid-cols-2">
      <select name="roomId" className="rounded-2xl bg-[var(--color-surface-low)] px-4 py-3">
        {rooms.map((room) => (
          <option key={room.id} value={room.id}>
            {room.name}
          </option>
        ))}
      </select>
      <select name="type" className="rounded-2xl bg-[var(--color-surface-low)] px-4 py-3">
        <option value="blocked">blocked</option>
        <option value="maintenance">maintenance</option>
        <option value="hold">hold</option>
      </select>
      <Input name="startAt" type="datetime-local" defaultValue="2026-04-05T14:00" required />
      <Input name="endAt" type="datetime-local" defaultValue="2026-04-06T11:00" required />
      <div className="lg:col-span-2">
        <Textarea name="reason" placeholder="Bakım, vip hold, özel organizasyon..." required />
      </div>
      <div className="lg:col-span-2">
        <FormMessage state={state} />
      </div>
      <div className="lg:col-span-2">
        <SubmitButton label="Blokaj Ekle" pendingLabel="Kaydediliyor..." />
      </div>
    </form>
  );
}

export function RoomStatusForm({ roomId, currentStatus }: { roomId: string; currentStatus: Room["status"] }) {
  const [state, action] = useActionState(updateRoomStatusAction, initialFormState);

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="roomId" value={roomId} />
      <select
        name="status"
        defaultValue={currentStatus}
        className="rounded-2xl bg-[var(--color-surface-low)] px-4 py-3 text-sm"
      >
        <option value="active">active</option>
        <option value="maintenance">maintenance</option>
        <option value="hidden">hidden</option>
      </select>
      <FormMessage state={state} />
      <SubmitButton label="Durumu Güncelle" pendingLabel="Güncelleniyor..." />
    </form>
  );
}

export function RoleUpdateForm({ user }: { user: PlatformUser }) {
  const [state, action] = useActionState(updateUserRoleAction, initialFormState);

  return (
    <form action={action} className="flex items-center gap-3">
      <input type="hidden" name="userId" value={user.id} />
      <select
        name="role"
        defaultValue={user.role}
        className="rounded-2xl bg-[var(--color-surface-low)] px-4 py-3 text-sm"
      >
        <option value="business_admin">business_admin</option>
        <option value="developer">developer</option>
        <option value="super_admin">super_admin</option>
      </select>
      <SubmitButton label="Kaydet" pendingLabel="Kaydediliyor..." />
      <FormMessage state={state} />
    </form>
  );
}

export function SystemSettingsForm({ settings }: { settings: SystemSettings }) {
  const [state, action] = useActionState(updateSystemSettingsAction, initialFormState);

  return (
    <form action={action} className="grid gap-4 md:grid-cols-3">
      <label className="space-y-2 text-sm">
        <span>Minimum konaklama saati</span>
        <Input name="minStayHours" type="number" defaultValue={settings.minStayHours} />
      </label>
      <label className="space-y-2 text-sm">
        <span>Maksimum advance gün</span>
        <Input name="maxAdvanceDays" type="number" defaultValue={settings.maxAdvanceDays} />
      </label>
      <label className="space-y-2 text-sm">
        <span>Check-in lead saati</span>
        <Input name="checkInLeadHours" type="number" defaultValue={settings.checkInLeadHours} />
      </label>
      <div className="md:col-span-3">
        <FormMessage state={state} />
      </div>
      <div className="md:col-span-3">
        <SubmitButton label="Ayarları Güncelle" pendingLabel="Güncelleniyor..." />
      </div>
    </form>
  );
}
