
import * as z from "zod";

// API 응답 스키마 정의
const ApiUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  address: z.object({
    city: z.string(),
    street: z.string(),
  }),
});

const ApiUsersSchema = z.array(ApiUserSchema);

type ApiUser = z.infer<typeof ApiUserSchema>;

// 공통 API 응답 래퍼
const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.boolean(),
    data: dataSchema,
    message: z.string().optional(),
  });

async function fetchUser(id: number): Promise<ApiUser> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  if (!response.ok) {
    throw new Error(`HTTP 오류: ${response.status}`);
  }

  const json: unknown = await response.json();

  // 런타임 검증 — API 응답이 예상 형식이 아니면 즉시 에러
  const parsed = ApiUserSchema.safeParse(json);

  if (!parsed.success) {
    throw new Error(
      `API 응답 형식 오류: ${parsed.error.issues.map((i) => i.message).join(", ")}`
    );
  }

  return parsed.data;
}

async function fetchUsers(): Promise<ApiUser[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const json: unknown = await response.json();

  return ApiUsersSchema.parse(json);
}
