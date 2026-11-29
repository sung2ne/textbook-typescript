
// strict 모드에서 빈 배열 리터럴은 any[]로 시작하고, 값을 넣으면 요소 타입이 정해집니다
const empty = []; // any[]

// 타입을 지정하면 처음부터 요소 타입이 고정됩니다
const numbers: number[] = [];

// 함수 반환으로 never 활용
function throwError(code: number, message: string): never {
  const error = new Error(message);
  (error as any).code = code;
  throw error;
}

function getUserOrThrow(users: Map<string, string>, id: string): string {
  const user = users.get(id);
  if (!user) {
    throwError(404, `사용자 ${id}를 찾을 수 없습니다`);
    // throwError가 never를 반환하므로 이 줄은 도달 불가
    // TypeScript는 이 사실을 알고 user를 string으로 처리합니다
  }
  return user; // user는 string — undefined 아님
}
