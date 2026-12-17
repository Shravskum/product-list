"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductCardProps } from "@/types/components";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductCard({ product }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative m-3 grid h-56 place-items-center rounded-xl bg-slate-50">
        {product.image && !imageFailed ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized
            className="object-contain p-6 mix-blend-multiply"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="text-sm text-slate-500">Image unavailable</span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 pt-2 pb-5">
        <p className="text-xs font-bold tracking-wider text-teal-800 uppercase">{product.category}</p>
        <h2 className="mt-2 text-lg leading-snug font-semibold">{product.title}</h2>
        <details className="mt-3 mb-5 text-sm leading-relaxed text-slate-600">
          <summary className="cursor-pointer font-medium hover:text-teal-800">Description</summary>
          <p className="mt-2">{product.description}</p>
        </details>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <strong className="text-xl tracking-tight">{currency.format(product.price)}</strong>
          <span className="text-sm font-medium">
            <span aria-hidden="true" className="text-amber-500">&#9733; </span>
            {product.rating.rate}<span className="sr-only"> out of 5</span>
            <span className="text-slate-500"> ({product.rating.count}<span className="sr-only"> reviews</span>)</span>
          </span>
        </div>
        <button
          type="button"
          disabled
          className="mt-4 w-full cursor-not-allowed rounded-lg bg-teal-800 py-3 text-sm font-semibold text-white"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
