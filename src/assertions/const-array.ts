
// as const 없이 — string[]
const permissions1 = ["read", "write", "delete"];
// permissions1의 타입: string[]

// as const — readonly 튜플
const permissions2 = ["read", "write", "delete"] as const;
// permissions2의 타입: readonly ["read", "write", "delete"]

type Permission = (typeof permissions2)[number];
// "read" | "write" | "delete"

function hasPermission(user: { permissions: Permission[] }, action: Permission): boolean {
  return user.permissions.includes(action);
}

// 설정 배열을 타입으로 활용하는 패턴
const ROUTES = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/users", name: "users" },
] as const;

type RouteName = (typeof ROUTES)[number]["name"];
// "home" | "about" | "users"
