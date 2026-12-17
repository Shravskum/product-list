export type ItemGuard<T> = (item: unknown) => item is T;

export interface StoreListState<T> {
  data: T[];
  loading: boolean;
  error: string | null;
}
