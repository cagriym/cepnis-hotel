import { SystemSettingsForm } from "@/components/panel/action-forms";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getActiveHotelId } from "@/lib/auth/session";
import { getSystemSettings } from "@/lib/services/platform-service";

export default async function DeveloperSettingsPage() {
  const hotelId = await getActiveHotelId();
  const settings = await getSystemSettings(hotelId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="System Settings"
        title="Rezervasyon politikaları ve sistem ayarları"
        description="Lead time, minimum konaklama ve advance pencere politikaları global olarak düzenlenir."
      />
      <Card>
        <SystemSettingsForm settings={settings} />
      </Card>
    </div>
  );
}
