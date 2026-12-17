"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductGridProps } from "@/types/components";
import ProductCard from "./ProductCard";
import Promotion from "./Promotion";
import Loader from "./Loader";

export default function ProductGrid({ products }: ProductGridProps) {
  const [limit, setLimit] = useState(8);
  const [loadingMore, setLoadingMore] = useState(false);
  const bottom = useRef<HTMLParagraphElement>(null);
  const hasMore = limit < products.length;

  useEffect(() => {
    if (!hasMore || !bottom.current) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || timer !== undefined) return;

      observer.disconnect();
      setLoadingMore(true);
      // Keep the loading message visible briefly for this in-memory batch.
      timer = window.setTimeout(() => {
        setLimit((current) => current + 4);
        setLoadingMore(false);
      }, 3000);
    });

    observer.observe(bottom.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [hasMore, limit]);

  return (
    <>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Promotion />
        {products.slice(0, limit).map((product, index) => (
          <li key={product.id} style={{ order: index }}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <p ref={bottom} className="mt-6 min-h-6 text-center text-sm text-slate-600">
        {loadingMore && <Loader message="Loading more products..." />}
        {!hasMore && (
          <span role="status">Results ended &middot; {products.length} {products.length === 1 ? "product" : "products"}</span>
        )}
      </p>
    </>
  );
}
