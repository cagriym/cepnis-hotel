import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[20px] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)]",
        className,
      )}
      {...props}
    />
  );
}
