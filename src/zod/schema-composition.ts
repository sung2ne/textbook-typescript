
import * as z from "zod";

const BaseUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.date(),
});

// 생성 시 — id, createdAt 제외
const CreateUserSchema = BaseUserSchema.omit({ id: true, createdAt: true });

// 수정 시 — 모든 필드 선택적 (id 제외)
const UpdateUserSchema = BaseUserSchema.omit({ id: true, createdAt: true }).partial();

// API 응답 — createdAt 필드 제외
const PublicUserSchema = BaseUserSchema.omit({ createdAt: true });

// 확장
const AdminUserSchema = BaseUserSchema.extend({
  role: z.literal("admin"),
  permissions: z.array(z.string()),
});

type CreateUserInput = z.infer<typeof CreateUserSchema>;
type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
type PublicUser = z.infer<typeof PublicUserSchema>;
type AdminUser = z.infer<typeof AdminUserSchema>;
