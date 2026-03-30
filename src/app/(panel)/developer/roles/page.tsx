import { RoleUpdateForm } from "@/components/panel/action-forms";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { listUsers } from "@/lib/services/platform-service";

export default async function DeveloperRolesPage() {
  const users = await listUsers();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Role Governance"
        title="Rol ve yetki yönetimi"
        description="Developer panelinde kullanıcı rolleri tek aksiyonla değiştirilebilir."
      />
      <div className="space-y-4">
        {users.map((user) => (
          <Card
            key={user.id}
            className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between"
          >
            <div>
              <p className="text-xl font-semibold">{user.name}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{user.email}</p>
              <div className="mt-3 flex items-center gap-3">
                <StatusBadge status="active" />
                <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {user.title}
                </span>
              </div>
            </div>
            <RoleUpdateForm user={user} />
          </Card>
        ))}
      </div>
    </div>
  );
}
