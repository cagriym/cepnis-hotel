import type { FormState } from "@/lib/actions/form-state";

export function FormMessage({ state }: { state: FormState }) {
  if (state.status !== "error" || !state.message) {
    return null;
  }

  return (
    <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-900">
      {state.message}
    </p>
  );
}
