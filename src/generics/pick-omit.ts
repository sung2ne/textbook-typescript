
// Pick: 특정 키만 선택
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

// Omit: 특정 키를 제외 (내장 Omit과 같은 정의)
type MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;

interface Product {
  id: number;
  title: string;
  price: number;
  stock: number;
  description: string;
}

type ProductSummary = MyPick<Product, "id" | "title" | "price">;
// { id: number; title: string; price: number }

type ProductWithoutStock = MyOmit<Product, "stock">;
// { id: number; title: string; price: number; description: string }

// 실전 활용 — API 요청/응답에서 ID 제거
type CreateProductRequest = Omit<Product, "id">;
// id 없이 나머지 모든 필드

type UpdateProductRequest = Partial<Omit<Product, "id">>;
// id 없이 나머지 모두 optional
