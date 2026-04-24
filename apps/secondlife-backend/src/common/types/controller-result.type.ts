import type { PaginationMeta } from './pagination-meta.type'

export type ControllerResult<T> =
  | T
  | { data: T; message?: string; meta?: PaginationMeta }
