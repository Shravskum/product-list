import type { CSSProperties } from "react";
import promotion from "@/config/promotion.json";

export default function Promotion() {
  const { row, label, title, description } = promotion;
  const rowsBefore = Number.isInteger(row) && row > 0 ? row - 1 : 1;

  // The banner sorts before the first card with the same order.
  const placement = {
    "--mobile-order": rowsBefore,
    "--tablet-order": rowsBefore * 2,
    "--desktop-order": rowsBefore * 4,
  } as CSSProperties;

  return (
    <li
      style={placement}
      className="col-span-full order-(--mobile-order) md:order-(--tablet-order) lg:order-(--desktop-order)"
    >
      <aside className="relative isolate flex flex-col items-center justify-between overflow-hidden rounded-2xl bg-linear-to-br from-teal-950 via-teal-900 to-teal-700 px-6 text-center text-white sm:flex-row sm:px-10 sm:text-left lg:px-14">
        <div className="max-w-xl pt-8 sm:pb-8">
          <p className="text-xs font-bold tracking-[0.18em] text-teal-200 uppercase">{label}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-5xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-teal-50 md:text-base">{description}</p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 300 220" className="w-44 shrink-0 sm:w-52 lg:w-72">
          <circle cx="157" cy="125" r="118" fill="#99f6e4" opacity=".12" />
          <ellipse cx="150" cy="192" rx="112" ry="10" fill="#042f2e" opacity=".4" />
          <g transform="rotate(-10 122 120)">
            <path d="M50 70h128l10 110H40Z" fill="#5eead4" />
            <path d="M50 70l19 14 4 96H40Z" fill="#14b8a6" />
            <path d="M91 88V60a29 29 0 0 1 58 0v28" fill="none" stroke="#ccfbf1" strokeWidth="8" strokeLinecap="round" />
          </g>
          <g transform="rotate(9 202 145)">
            <path d="M154 99h93l10 86H144Z" fill="#fcd34d" />
            <path d="M247 99l-17 12-2 74h29Z" fill="#f59e0b" />
            <path d="M172 112V92a19 19 0 0 1 38 0v20" fill="none" stroke="#fffbeb" strokeWidth="6" strokeLinecap="round" />
          </g>
          <path fill="white" d="M235 22q0 25 22 25-22 0-22 25 0-25-22-25 22 0 22-25M30 63q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14" />
        </svg>
      </aside>
    </li>
  );
}
