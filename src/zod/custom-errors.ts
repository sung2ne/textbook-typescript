
import * as z from "zod";

// Zod 3.x — required_error, invalid_type_error 사용
const OrderSchema = z.object({
  quantity: z.number({
    required_error: "수량을 입력하세요.",
    invalid_type_error: "수량은 숫자여야 합니다.",
  }).int("수량은 정수여야 합니다.").positive("수량은 1 이상이어야 합니다."),

  address: z.string({
    required_error: "배송 주소를 입력하세요.",
  }).min(5, "주소를 더 자세히 입력하세요."),
});

const result = OrderSchema.safeParse({ quantity: 0, address: "서울" });

if (!result.success) {
  // 첫 번째 에러 메시지
  console.log(result.error.issues[0].message);
  // "수량은 1 이상이어야 합니다."

  // Zod 3.x — format()으로 필드별 에러 정리
  const formatted = result.error.format();
  console.log(formatted.quantity?._errors);
  // ["수량은 1 이상이어야 합니다."]
  console.log(formatted.address?._errors);
  // ["주소를 더 자세히 입력하세요."]
}
