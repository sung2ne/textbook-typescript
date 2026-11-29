
// interface — 객체 구조를 정의할 때 권장
// 장점: 선언 병합(declaration merging) 가능, 에러 메시지가 더 명확
interface User {
  id: number;
  name: string;
  email: string;
}

// 확장이 자유로움
interface AdminUser extends User {
  role: "admin";
  permissions: string[];
}

// type — 유니온, 인터섹션, 유틸리티 타입에 필요
// interface로는 표현할 수 없는 타입에 사용
type UserId = number;
type UserRole = "admin" | "editor" | "viewer";
type UserOrAdmin = User | AdminUser;
type UserKeys = keyof User;
type ReadonlyUser = Readonly<User>;
