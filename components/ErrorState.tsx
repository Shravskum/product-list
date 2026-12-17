import type { ErrorStateProps } from "@/types/components";

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
      <p role="alert" className="flex flex-1 items-center gap-3 font-medium">
        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border-2 font-bold">!</span>
        {message}
      </p>
      <button type="button" onClick={onRetry} className="cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-red-100">
        Try again
      </button>
    </div>
  );
}
