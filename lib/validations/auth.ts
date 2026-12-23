import { z } from "zod"

export const loginSchema = z.object({
  email: z.email({ message: "올바른 이메일 주소를 입력하세요." }),
  password: z
    .string()
    .min(8, { message: "비밀번호는 8자 이상이어야 합니다." }),
})

export type LoginValues = z.infer<typeof loginSchema>

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { message: "이름은 2자 이상 입력하세요." }),
    email: z.email({ message: "올바른 이메일 주소를 입력하세요." }),
    password: z
      .string()
      .min(8, { message: "비밀번호는 8자 이상이어야 합니다." }),
    confirmPassword: z.string(),
    agree: z.boolean().refine((v) => v === true, {
      message: "이용약관에 동의해야 합니다.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["confirmPassword"],
  })

export type SignupValues = z.infer<typeof signupSchema>
