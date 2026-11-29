
// 제네릭 응답 래퍼 — API 응답에 자주 쓰는 패턴
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  timestamp: Date;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

// 동일한 ApiResponse 인터페이스로 다양한 응답 표현
const userResponse: ApiResponse<User> = {
  data: { id: 1, name: "Alice", email: "alice@example.com" },
  status: 200,
  message: "OK",
  timestamp: new Date(),
};

const productResponse: ApiResponse<Product[]> = {
  data: [
    { id: 1, title: "TypeScript 책", price: 30000 },
    { id: 2, title: "JavaScript 책", price: 25000 },
  ],
  status: 200,
  message: "OK",
  timestamp: new Date(),
};
