"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import type { ItemGuard, StoreListState } from "@/types/store";

function isProduct(item: unknown): item is Product {
  if (!item || typeof item !== "object") return false;
  const product = item as Partial<Product>;
  return (
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.price === "number" &&
    typeof product.description === "string" &&
    typeof product.category === "string" &&
    (product.image === undefined || typeof product.image === "string") &&
    typeof product.rating?.rate === "number" &&
    typeof product.rating?.count === "number"
  );
}

function isCategory(item: unknown): item is string {
  return typeof item === "string";
}

function useStoreList<T>(path: string, isItem: ItemGuard<T>) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<StoreListState<T>>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const response = await fetch(`https://fakestoreapi.com/${path}`, { signal });
        if (!response.ok) {
          throw new Error(`Failed to load ${path} (HTTP ${response.status}).`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isItem)) {
          throw new Error(`Unexpected response from ${path}.`);
        }
        if (!signal.aborted) setState({ data, loading: false, error: null });
      } catch (error) {
        if (signal.aborted) return;
        setState({
          data: [],
          loading: false,
          error: error instanceof Error ? error.message : `Failed to load ${path}.`,
        });
      }
    }

    void load();
    return () => controller.abort();
  }, [path, isItem, attempt]);

  function retry() {
    setState({ data: [], loading: true, error: null });
    setAttempt((current) => current + 1);
  }

  return { ...state, retry };
}

export function useProducts() {
  const { data: products, ...status } = useStoreList("products", isProduct);
  return { products, ...status };
}

export function useCategories() {
  const { data: categories, ...status } = useStoreList(
    "products/categories",
    isCategory,
  );
  return { categories, ...status };
}
