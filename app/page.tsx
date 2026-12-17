"use client";

import { useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import Loader from "@/components/Loader";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { useCategories, useProducts } from "@/hooks/useFakeStore";

export default function Home() {
  const { products, loading, error, retry: retryProducts } = useProducts();
  const {
    categories,
    loading: loadingCategories,
    error: categoryError,
    retry: retryCategories,
  } = useCategories();
  const [category, setCategory] = useState("");
  const visibleProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10 md:px-8 md:py-16">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight">Products</h1>
          {!loading && !error && (
            <span role="status" className="rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-900">
              {visibleProducts.length} <span className="sr-only">products</span>
            </span>
          )}
        </div>
        <div className="flex w-full items-center gap-4 sm:w-auto">
          <select
            aria-label="Filter by category"
            className="min-w-0 flex-1 cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-medium capitalize shadow-xs disabled:cursor-default sm:min-w-52"
            value={category}
            disabled={loadingCategories || !categories.length}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">{loadingCategories ? "Loading categories..." : "All categories"}</option>
            {categories.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <button
            type="button"
            disabled={!category}
            onClick={() => setCategory("")}
            className="cursor-pointer py-3 text-sm font-semibold text-teal-800 enabled:hover:underline disabled:cursor-not-allowed disabled:text-slate-400"
          >
            Clear filter
          </button>
        </div>
      </header>

      {categoryError && (
        <ErrorState message="Couldn’t load categories." onRetry={retryCategories} />
      )}
      {loading ? (
        <div className="py-20">
          <Loader message="Loading products..." />
        </div>
      ) : error ? (
        <ErrorState message="Couldn’t load products." onRetry={retryProducts} />
      ) : visibleProducts.length === 0 ? (
        <EmptyState onClear={category ? () => setCategory("") : undefined} />
      ) : (
        <ProductGrid key={category} products={visibleProducts} />
      )}
    </main>
  );
}
