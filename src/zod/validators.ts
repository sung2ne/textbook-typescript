
import * as z from "zod";

const ProductSchema = z.object({
  // 문자열 검증
  name: z.string().min(1, "상품명을 입력하세요.").max(100),
  slug: z.string().regex(/^[a-z0-9-]+$/, "소문자, 숫자, 하이픈만 허용됩니다."),
  email: z.string().email("유효한 이메일 주소를 입력하세요."),
  url: z.string().url("유효한 URL을 입력하세요.").optional(),

  // 숫자 검증
  price: z.number().positive("가격은 0보다 커야 합니다."),
  stock: z.number().int("재고는 정수여야 합니다.").min(0),
  discount: z.number().min(0).max(100).default(0),

  // 배열
  tags: z.array(z.string()).min(1).max(10),

  // 열거형
  status: z.enum(["draft", "published", "archived"]),

  // 날짜
  publishedAt: z.date().nullable(),
});

type Product = z.infer<typeof ProductSchema>;
