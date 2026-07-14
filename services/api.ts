/**
 * Mock transport. Every service function returns a promise that resolves after
 * a short delay, exactly like a network call. Replace the body of each service
 * with a call to the shared `api` axios instance when the backend is ready —
 * the function signatures and return types stay identical.
 */
export function mockResponse<T>(data: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export function paginate<T>(rows: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize;
  return {
    data: rows.slice(start, start + pageSize),
    total: rows.length,
    page,
    pageSize,
  };
}
