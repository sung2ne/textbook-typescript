
import * as z from "zod";   // zod는 타입 내장
import axios from "axios";  // axios도 타입 내장

// zod 스키마 정의 — 타입 자동 추론
const UserSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
});

type User = z.infer<typeof UserSchema>;

// axios — 제네릭으로 응답 타입 지정
async function fetchUser(id: number): Promise<User> {
  const response = await axios.get<User>(`/api/users/${id}`);
  return response.data; // response.data는 User 타입
}
