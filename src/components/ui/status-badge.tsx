import { cn } from "@/lib/utils/cn";

export function StatusBadge({
  status,
}: {
  status:
    | "pending"
    | "confirmed"
    | "cancelled"
    | "active"
    | "maintenance"
    | "hidden"
    | "blocked"
    | "hold";
}) {
  const map: Record<string, string> = {
    pending: "bg-amber-100 text-amber-900",
    confirmed: "bg-emerald-100 text-emerald-900",
    cancelled: "bg-rose-100 text-rose-900",
    active: "bg-emerald-100 text-emerald-900",
    maintenance: "bg-stone-200 text-stone-900",
    hidden: "bg-slate-200 text-slate-900",
    blocked: "bg-rose-100 text-rose-900",
    hold: "bg-amber-100 text-amber-900",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]",
        map[status],
      )}
    >
      {status}
    </span>
  );
}
