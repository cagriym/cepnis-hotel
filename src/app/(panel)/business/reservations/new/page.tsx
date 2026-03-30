import { ManualReservationForm } from "@/components/panel/action-forms";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getActiveHotelId } from "@/lib/auth/session";
import { listRooms } from "@/lib/services/room-service";

export default async function ManualReservationPage() {
  const hotelId = await getActiveHotelId();
  const rooms = await listRooms(hotelId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Manual Booking"
        title="Manuel rezervasyon ekle"
        description="İşletme ekibi tarafından açılan kayıtlar da müşteri tarafıyla aynı overlap guard üzerinden geçer."
      />
      <Card>
        <ManualReservationForm rooms={rooms.filter((room) => room.status === "active")} />
      </Card>
    </div>
  );
}
