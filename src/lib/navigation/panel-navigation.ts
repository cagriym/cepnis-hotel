import type { PanelScope } from "@/lib/types/domain";

export const panelNavigation: Record<
  PanelScope,
  Array<{ href: string; label: string; description: string }>
> = {
  business: [
    { href: "/business", label: "Dashboard", description: "Operasyon özeti" },
    { href: "/business/reservations", label: "Rezervasyonlar", description: "Liste ve akış" },
    { href: "/business/reservations/new", label: "Manuel Ekle", description: "Hızlı kayıt" },
    { href: "/business/calendar", label: "Takvim", description: "Çakışma görünümü" },
    { href: "/business/rooms", label: "Odalar", description: "Envanter yönetimi" },
    { href: "/business/availability", label: "Müsaitlik", description: "Blokaj ve bakım" },
    { href: "/business/customers", label: "Müşteriler", description: "CRM görünümü" },
  ],
  developer: [
    { href: "/developer", label: "Genel Bakış", description: "Global istatistikler" },
    { href: "/developer/businesses", label: "İşletmeler", description: "Multi-tenant yönetim" },
    { href: "/developer/roles", label: "Roller", description: "Yetki matrisleri" },
    { href: "/developer/settings", label: "Sistem Ayarları", description: "Rezervasyon politikaları" },
    { href: "/developer/logs", label: "Loglar", description: "Audit ve güvenlik" },
  ],
};
