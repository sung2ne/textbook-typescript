
import * as z from "zod";

// 문자열로 들어온 날짜를 Date 객체로 변환
const DateSchema = z.string().transform((val) => new Date(val));

// 공백 제거 + 소문자 변환
const NormalizedEmailSchema = z
  .string()
  .trim()
  .email()
  .transform((val) => val.toLowerCase());

// API 응답 — 서버 필드명(snake_case)을 클라이언트 타입(camelCase)으로 변환
const ServerUserSchema = z
  .object({
    user_id: z.number(),
    full_name: z.string(),
    created_at: z.string(),
  })
  .transform((data) => ({
    id: data.user_id,
    name: data.full_name,
    createdAt: new Date(data.created_at),
  }));

type ClientUser = z.infer<typeof ServerUserSchema>;
// { id: number; name: string; createdAt: Date }

const raw = { user_id: 1, full_name: "Alice", created_at: "2024-01-01" };
const user = ServerUserSchema.parse(raw);
console.log(user.id);        // 1
console.log(user.createdAt); // Date 객체
