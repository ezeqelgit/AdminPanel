export type Pagination = {
  page: number
  limit: number
  skip: number
}

export function paginate(
  page: number | undefined,
  limit: number | undefined,
  max: number,
): Pagination {
  const safePage = Math.max(1, page ?? 1)
  const safeLimit = Math.min(max, Math.max(1, limit ?? max))

  return {
    page: safePage,
    limit: safeLimit,
    skip: (safePage - 1) * safeLimit,
  }
}

export function hasMore(skip: number, loaded: number, total: number): boolean {
  return skip + loaded < total
}
