
import * as z from "zod";

// 원시 타입 스키마
const nameSchema = z.string();
const ageSchema = z.number();
const activeSchema = z.boolean();

// 객체 스키마
const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  age: z.number().min(0).max(150),
  role: z.enum(["admin", "editor", "viewer"]),
  createdAt: z.date().optional(),
});

// z.infer로 TypeScript 타입 자동 추출
type User = z.infer<typeof UserSchema>;
// 위와 동일:
// type User = {
//   id: number;
//   name: string;
//   email: string;
//   age: number;
//   role: "admin" | "editor" | "viewer";
//   createdAt?: Date;
// }
