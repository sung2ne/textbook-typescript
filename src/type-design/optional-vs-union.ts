
interface Product {
  id: number;
  name: string;
}

// Before — 의미가 모호한 옵셔널
interface SearchResultBefore {
  query: string;
  results?: Product[];      // 검색 전? 결과 없음? 구분 불가
  totalCount?: number;
  error?: string;
}

// After — 상태가 명확한 유니온
type SearchResult =
  | { status: "idle" }
  | { status: "loading"; query: string }
  | { status: "success"; query: string; results: Product[]; totalCount: number }
  | { status: "empty"; query: string }
  | { status: "error"; query: string; error: string };

function handleSearch(result: SearchResult) {
  if (result.status === "success") {
    // result.results, result.totalCount 사용 가능 — 보장됨
    console.log(`${result.totalCount}개 결과 중 ${result.results.length}개 표시`);
  }
}
