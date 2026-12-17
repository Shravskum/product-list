import type { EmptyStateProps } from "@/types/components";

export default function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto size-12 text-teal-700">
        <path strokeLinejoin="round" d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5" />
      </svg>
      <div role="status">
        <h2 className="mt-4 text-xl font-semibold">No products found</h2>
        <p className="mt-2 text-sm text-slate-600">
          {onClear ? "Try another category or clear your filter." : "Check back later for new products."}
        </p>
      </div>
      {onClear && (
        <button type="button" onClick={onClear} className="mt-5 cursor-pointer rounded-lg bg-teal-800 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-900">
          Clear filter
        </button>
      )}
    </section>
  );
}
