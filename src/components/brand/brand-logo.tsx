import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3 text-[#d7b56d]", className)}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d7b56d]/40 bg-[#1f242b] text-lg font-semibold">
        C
      </div>
      <div className={compact ? "hidden sm:block" : ""}>
        <p className="font-serif-display text-2xl leading-none">Cepni&apos;s Hotel</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-[#d7b56d]/70">
          luxury reserve
        </p>
      </div>
    </div>
  );
}
