import { PaginationMeta } from './pagination-meta.type';

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
  meta?: PaginationMeta;
};
