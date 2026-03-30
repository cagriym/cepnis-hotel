import Link from "next/link";
import { CalendarDays, Euro, Percent, Plus, UserRoundCheck } from "lucide-react";
import { OccupancyBoard } from "@/components/panel/occupancy-board";
import { Card } from "@/components/ui/card";
import { getActiveHotelId } from "@/lib/auth/session";
import {
  listAvailabilityBlocks,
} from "@/lib/services/availability-service";
import { getBusinessDashboardData } from "@/lib/services/platform-service";
import { listReservations } from "@/lib/services/reservation-service";
import { listRooms } from "@/lib/services/room-service";
import { formatCurrency, formatDateOnly } from "@/lib/utils/date";

export default async function BusinessDashboardPage() {
  const hotelId = await getActiveHotelId();
  const [dashboard, reservations, rooms, blocks] = await Promise.all([
    getBusinessDashboardData(hotelId),
    listReservations(hotelId),
    listRooms(hotelId),
    listAvailabilityBlocks(hotelId),
  ]);

  const cards = [
    {
      label: "Bugun Girisler",
      value: String(dashboard.reservationSummary.confirmed),
      icon: UserRoundCheck,
      tone: "bg-[#eaf2ff] text-[#4f6fa8]",
    },
    {
      label: "Haftalik Gelir",
      value: formatCurrency(dashboard.reservationSummary.totalRevenue, "EUR"),
      icon: Euro,
      tone: "bg-[#e8f8ef] text-[#42a365]",
    },
    {
      label: "Doluluk Orani",
      value: `${Math.min(98, dashboard.roomStats.reservationStatusMap.confirmed * 12 + 45)}%`,
      icon: Percent,
      tone: "bg-[#efebff] text-[#7a63c5]",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-5 xl:grid-cols-[1fr_1fr_1fr_0.9fr]">
        {cards.map((card) => (
          <Card
            key={card.label}
            className="rounded-[20px] border border-white bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
          >
            <div className="flex items-start gap-4">
              <div className={`rounded-2xl p-3 ${card.tone}`}>
                <card.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[15px] text-[#111827]">{card.label}</p>
                <p className="mt-1 text-5xl font-semibold tracking-tight text-[#111827]">
                  {card.value}
                </p>
              </div>
            </div>
          </Card>
        ))}

        <Card className="flex items-center justify-between rounded-[20px] border border-white bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
          <div>
            <p className="text-[15px] text-[#111827]">Hizli Islem</p>
            <p className="mt-1 text-sm text-[#6b7280]">Yeni manuel rezervasyon</p>
          </div>
          <Link
            href="/business/reservations/new"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1f2630] text-white"
          >
            <Plus className="h-6 w-6" />
          </Link>
        </Card>
      </div>

      <Card className="rounded-[22px] border border-white bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[18px] font-semibold text-[#111827]">Doluluk Takvimi</h2>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#111827]">
            <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-[#45b36b]" /> Onaylandi</div>
            <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-[#f4c542]" /> Beklemede</div>
            <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-[#d9534f]" /> Engellendi</div>
          </div>
        </div>
        <OccupancyBoard rooms={rooms} reservations={reservations} blocks={blocks} />
      </Card>

      <Card className="rounded-[22px] border border-white bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#111827]">Son Rezervasyonlar</h2>
          <div className="flex items-center gap-2 text-sm text-[#6b7280]">
            <CalendarDays className="h-4 w-4" />
            {formatDateOnly(new Date("2026-03-30T09:00:00+03:00"))}
          </div>
        </div>
        <div className="overflow-hidden rounded-[18px] bg-[#f9fafb]">
          <table className="w-full text-left">
            <thead className="text-[14px] text-[#111827]">
              <tr className="border-b border-[#e5e7eb]">
                <th className="px-5 py-4">Rezervasyon</th>
                <th className="px-5 py-4">Odalarin Tipi</th>
                <th className="px-5 py-4">Check in / Out</th>
                <th className="px-5 py-4">Durum</th>
              </tr>
            </thead>
            <tbody>
              {reservations.slice(0, 6).map((reservation) => {
                const room = rooms.find((item) => item.id === reservation.roomId);
                const pillClass =
                  reservation.status === "confirmed"
                    ? "bg-[#45b36b]"
                    : reservation.status === "pending"
                      ? "bg-[#f4c542] text-[#3b2d00]"
                      : "bg-[#d9534f]";
                return (
                  <tr key={reservation.id} className="border-b border-[#edf1f5] text-[15px] text-[#111827]">
                    <td className="px-5 py-4">{reservation.guestName}</td>
                    <td className="px-5 py-4">{room?.type ?? "-"}</td>
                    <td className="px-5 py-4">
                      {formatDateOnly(reservation.checkIn)} - {formatDateOnly(reservation.checkOut)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-sm text-white ${pillClass}`}>
                        {reservation.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
