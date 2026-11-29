
import * as z from "zod";

// 회원가입 폼 스키마
const SignupSchema = z
  .object({
    username: z
      .string()
      .min(3, "사용자 이름은 3자 이상이어야 합니다.")
      .max(20, "사용자 이름은 20자 이하여야 합니다.")
      .regex(/^[a-zA-Z0-9_]+$/, "영문, 숫자, 밑줄만 사용할 수 있습니다."),
    email: z.string().email("유효한 이메일 주소를 입력하세요."),
    password: z
      .string()
      .min(8, "비밀번호는 8자 이상이어야 합니다.")
      .regex(/[A-Z]/, "대문자를 포함해야 합니다.")
      .regex(/[0-9]/, "숫자를 포함해야 합니다."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["confirmPassword"],
  });

type SignupInput = z.infer<typeof SignupSchema>;

function validateSignup(input: unknown): SignupInput | null {
  const result = SignupSchema.safeParse(input);

  if (!result.success) {
    // 필드별 에러 메시지 추출
    const fieldErrors = result.error.issues.reduce(
      (acc, issue) => {
        const field = issue.path[0] as string;
        acc[field] = issue.message;
        return acc;
      },
      {} as Record<string, string>
    );

    console.error("검증 실패:", fieldErrors);
    return null;
  }

  return result.data;
}

// 사용 예
const formData = {
  username: "alice123",
  email: "alice@example.com",
  password: "SecurePass1",
  confirmPassword: "SecurePass1",
};

const validated = validateSignup(formData);
if (validated) {
  console.log("회원가입 처리:", validated.username);
}
