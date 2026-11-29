
type UserRole = "admin" | "editor" | "viewer";

interface User {
  name: string;
  role: UserRole;
}

// 사용자 목록 allUsers는 이미 있다고 가정한 선언입니다
declare const allUsers: User[];

// 나쁜 패턴 — 매개변수 너무 좁음
function sumBad(arr: number[]): number {
  return arr.reduce((a, b) => a + b, 0);
}
// readonly 배열, as const로 만든 readonly 튜플을 넘길 수 없음

// 좋은 패턴 — 매개변수는 넓게 (읽기 전용 배열 허용)
function sum(arr: readonly number[]): number {
  return arr.reduce((a, b) => a + b, 0);
}

const nums = [1, 2, 3] as const;
sum(nums); // 정상 동작

// 나쁜 패턴 — 반환값 너무 넓음
function getAdminsBad(users: User[]): User[] {
  return users.filter((u) => u.role === "admin");
  // 반환값이 admin만 있다는 정보가 손실됨
}

// 좋은 패턴 — 반환값은 좁게
type AdminUser = User & { role: "admin" };

function getAdmins(users: User[]): AdminUser[] {
  return users.filter((u): u is AdminUser => u.role === "admin");
}

const admins = getAdmins(allUsers);
// admins의 각 요소는 role이 반드시 "admin"임이 보장됨
