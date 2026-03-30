import { PanelShell } from "@/components/panel/panel-shell";
import { getSessionUser } from "@/lib/auth/session";

export default async function DeveloperLayout({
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
      scope="developer"
      user={user}
      title="Global Platform Control"
      subtitle="Developer / super admin"
    >
      {children}
    </PanelShell>
  );
}
