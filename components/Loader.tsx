import type { LoaderProps } from "@/types/components";

export default function Loader({ message }: LoaderProps) {
  return (
    <span role="status" className="flex items-center justify-center gap-3 text-sm font-medium text-slate-600">
      <span
        aria-hidden="true"
        className="size-5 rounded-full border-2 border-teal-200 border-t-teal-800 motion-safe:animate-spin"
      />
      {message}
    </span>
  );
}
