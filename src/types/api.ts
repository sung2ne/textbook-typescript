
import type { User } from "./domain/user";

// 성공/실패를 모두 담는 공통 응답 타입
export type ApiResponse<T> =
  | { success: true; data: T; message?: string }
  | { success: false; error: string; code: number };

// 페이지네이션 응답
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
}

// 에러 타입
export interface ApiError {
  code: number;
  message: string;
  details?: Record<string, string[]>;
}

// 사용 예
async function fetchUsers(page: number): Promise<ApiResponse<PaginatedResponse<User>>> {
  const response = await fetch(`/api/users?page=${page}`);
  return response.json(); // 주의: json()은 any를 돌려줍니다. 실무에서는 Ch 04처럼 Zod로 검증한 뒤 반환합니다
}
