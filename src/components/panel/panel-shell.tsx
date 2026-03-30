import Link from "next/link";
import { Bell, CalendarDays, LayoutDashboard, LogOut, Settings, Shield, Users } from "lucide-react";
import { logoutAction } from "@/lib/actions/auth-actions";
import { panelNavigation } from "@/lib/navigation/panel-navigation";
import type { PanelScope, SessionUser } from "@/lib/types/domain";
import { cn } from "@/lib/utils/cn";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";

const iconMap = {
  Dashboard: LayoutDashboard,
  Rezervasyonlar: CalendarDays,
  "Manuel Ekle": CalendarDays,
  Takvim: CalendarDays,
  Odalar: LayoutDashboard,
  Musaitlik: CalendarDays,
  Musteriler: Users,
  "Genel Bakiş": LayoutDashboard,
  "Genel Bakis": LayoutDashboard,
  Isletmeler: Users,
  Roller: Shield,
  "Sistem Ayarlari": Settings,
  Loglar: Bell,
};

export function PanelShell({
  scope,
  user,
  title,
  subtitle,
  children,
}: {
  scope: PanelScope;
  user: SessionUser;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const links = panelNavigation[scope];

  return (
    <div className="min-h-screen bg-[#eef2f7] text-[#111827]">
      <div className="grid min-h-screen lg:grid-cols-[244px_1fr]">
        <aside className="flex flex-col bg-[linear-gradient(180deg,#1f2630_0%,#1a2028_100%)] px-4 py-6 text-white shadow-[12px_0_40px_rgba(0,0,0,0.15)]">
          <BrandLogo className="justify-center pb-6" compact />
          <nav className="space-y-2">
            {links.map((item, index) => {
              const Icon = iconMap[item.label as keyof typeof iconMap] ?? LayoutDashboard;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-white/72 transition hover:bg-white/8 hover:text-white",
                    index === 0 && "bg-white/10 text-white",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-white/55">
              {scope === "developer" ? "Developer Core" : "Super Admin"}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-white/85">Panel mode</span>
              <span className="h-6 w-11 rounded-full bg-[#7c88ff] p-1">
                <span className="block h-4 w-4 rounded-full bg-white translate-x-5" />
              </span>
            </div>
            <p className="mt-3 text-sm text-white/55">
              Select the active branch or governance layer.
            </p>
          </div>

          <div className="mt-auto space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="mt-1 text-sm text-white/60">{user.title}</p>
              <p className="mt-3 rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80">
                Cepni&apos;s Hotel
              </p>
            </div>
            <form action={logoutAction}>
              <Button
                type="submit"
                variant="secondary"
                className="flex w-full items-center justify-center gap-2 bg-white text-[#111827]"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="flex items-center justify-between border-b border-[#dde3ea] bg-white px-6 py-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#9ca3af]">{subtitle}</p>
              <h1 className="mt-1 text-[18px] font-semibold text-[#111827]">{title}</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="rounded-full p-2 text-[#6b7280] transition hover:bg-[#f3f4f6]">
                <Bell className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-[linear-gradient(135deg,#f6dca5_0%,#cfa955_100%)]" />
                <div className="text-right">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-sm text-[#6b7280]">{scope === "developer" ? "Admin" : "Operator"}</p>
                </div>
              </div>
            </div>
          </header>
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
