import { PanelShell } from "@/components/panel/panel-shell";
import { getSessionUser } from "@/lib/auth/session";

export default async function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    return children;
  }

  return (
    <PanelShell
      scope="business"
      user={user}
      title="İşletme Operasyonları"
      subtitle="Business command layer"
    >
      {children}
    </PanelShell>
  );
}
