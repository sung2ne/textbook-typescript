
import * as z from "zod";

const UserSchema = z.object({
  name: z.string(),
  age: z.number(),
});

// parse — 실패 시 예외 던짐
try {
  const user = UserSchema.parse({ name: "Alice", age: 30 });
  console.log(user.name); // "Alice", 타입: string
} catch (err) {
  // 위 입력은 검증을 통과하므로 이 블록은 실행되지 않습니다
  // age에 "스물다섯" 같은 문자열을 넣으면 issues는 다음과 같습니다
  if (err instanceof z.ZodError) {
    console.error(err.issues);
    // [{ code: 'invalid_type', expected: 'number', received: 'string', path: ['age'], message: 'Expected number, received string' }]
  }
}

// safeParse — 실패해도 예외 없이 결과 반환
const result = UserSchema.safeParse({ name: "Bob", age: "스물다섯" });

if (result.success) {
  console.log(result.data.name); // result.data는 { name: string; age: number } 타입
} else {
  console.log(result.error.issues); // 상세 에러 정보
}
