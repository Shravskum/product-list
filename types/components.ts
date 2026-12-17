import type { Product } from "./product";

export type ProductCardProps = {
  product: Product;
};

export type ProductGridProps = {
  products: Product[];
};

export type LoaderProps = {
  message: string;
};

export type EmptyStateProps = {
  onClear?: () => void;
};

export type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};
