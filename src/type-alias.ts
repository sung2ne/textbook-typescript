
// 원시 타입에 이름 붙이기
type UserId = number;
type Email = string;

// 객체 타입
type User = {
  id: UserId;
  name: string;
  email: Email;
};

// 유니온 타입
type Status = "active" | "inactive" | "banned";

// 인터섹션 타입
type AdminUser = User & { permissions: string[] };

// 함수 타입
type Handler<T, R> = (input: T) => R;
type StringHandler = Handler<string, void>;
