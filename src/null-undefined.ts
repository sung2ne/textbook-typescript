
// 예제용 선언
interface User { id: number; name: string }
declare const db: { find(id: number): User | undefined };

// 명시적으로 허용할 때만 할당 가능
let username: string | null = null;
let middleName: string | undefined = undefined;

// 함수 반환에서 자주 쓰는 패턴
function findUser(id: number): User | null {
  return db.find(id) ?? null;
}
