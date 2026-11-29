
const users = [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }];

// noUncheckedIndexedAccess를 켰을 때의 에러입니다
console.log(users[0].name); // 에러 발생: Object is possibly 'undefined'.

// 해결 방법 1: 옵셔널 체이닝
console.log(users[0]?.name);

// 해결 방법 2: 명시적 검사
if (users[0]) {
  console.log(users[0].name);
}

// 해결 방법 3: 기본값
const firstName = users[0]?.name ?? "알 수 없음";
