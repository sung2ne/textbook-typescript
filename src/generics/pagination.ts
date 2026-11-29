
interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}

interface Cursor<T> {
  items: T[];
  nextCursor: string | null;
  prevCursor: string | null;
}

// 페이지네이션을 처리하는 제네릭 함수
function paginate<T>(items: T[], page: number, pageSize: number): Page<T> {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedItems = items.slice(start, end);

  return {
    items: paginatedItems,
    total: items.length,
    page,
    pageSize,
    hasNext: end < items.length,
    hasPrev: page > 1,
  };
}
