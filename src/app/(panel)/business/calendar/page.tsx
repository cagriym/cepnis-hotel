import { AvailabilityCalendar } from "@/components/guest/availability-calendar";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getActiveHotelId } from "@/lib/auth/session";
import { getAvailabilitySnapshot } from "@/lib/services/availability-service";

export default async function BusinessCalendarPage() {
  const hotelId = await getActiveHotelId();
  const snapshot = await getAvailabilitySnapshot(hotelId, 10);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Calendar"
        title="Rezervasyon ve blokaj takvimi"
        description="Soft-grid görünümde confirmed, pending ve blokaj aralıklarının müşteriye nasıl yansıdığı görülebilir."
      />
      <Card>
        <AvailabilityCalendar snapshot={snapshot} />
      </Card>
    </div>
  );
}
