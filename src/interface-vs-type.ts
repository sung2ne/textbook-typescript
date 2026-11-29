
interface User {
  id: number;
  name: string;
  email: string;
}

// interface는 객체 타입만 정의 가능
// interface Status = "active" | "inactive";  // Error — 유니온은 type만 가능
