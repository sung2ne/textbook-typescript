
interface User {
  id: number;
  name: string;
}

const user: User = { id: 1, name: "Alice" };

console.log(user.email); // 에러 발생
// Property 'email' does not exist on type 'User'.

// 해결 방법 1: 타입에 프로퍼티 추가
interface UserWithEmail {
  id: number;
  name: string;
  email: string;
}

// 해결 방법 2: 선택적 프로퍼티
interface UserOptionalEmail {
  id: number;
  name: string;
  email?: string;
}

const u2: UserOptionalEmail = { id: 1, name: "Alice" };
if (u2.email) {
  console.log(u2.email); // 여기서는 string으로 좁혀짐
}
