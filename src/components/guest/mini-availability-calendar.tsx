import { addDays, format } from "date-fns";

export function MiniAvailabilityCalendar({
  unavailableDates,
}: {
  unavailableDates: string[];
}) {
  const start = new Date("2026-03-30T00:00:00+03:00");
  const days = Array.from({ length: 14 }, (_, index) => addDays(start, index));

  return (
    <div className="rounded-md border border-[#e4d6b9] bg-[#faf7ef] p-2">
      <div className="mb-2 flex items-center justify-between text-[10px] font-semibold text-[#4b5563]">
        <span>Mar 2026</span>
        <span>Apr 2026</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[9px] text-[#7b7b7b]">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const blocked = unavailableDates.includes(key);

          return (
            <div
              key={key}
              className={`flex h-7 items-center justify-center rounded text-[10px] ${
                blocked
                  ? "bg-[#c94f4f] text-white"
                  : "bg-white text-[#1f242b] ring-1 ring-[#e9ddc5]"
              }`}
            >
              {format(day, "d")}
            </div>
          );
        })}
      </div>
    </div>
  );
}
