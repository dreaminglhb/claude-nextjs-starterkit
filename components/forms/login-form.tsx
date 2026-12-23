"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { SubmitButton } from "@/components/common/submit-button"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { loginSchema, type LoginValues } from "@/lib/validations/auth"

export function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })
  const { errors, isSubmitting } = form.formState

  async function onSubmit(values: LoginValues) {
    // 예시 UI입니다. 실제 인증 API 호출로 교체하세요.
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success("로그인 요청이 처리되었습니다 (예시)", {
      description: values.email,
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="login-email">이메일</FieldLabel>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="login-password">비밀번호</FieldLabel>
            <Button variant="link" size="xs" type="button" className="px-0">
              비밀번호 찾기
            </Button>
          </div>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <SubmitButton pending={isSubmitting} className="w-full">
          로그인
        </SubmitButton>
        <FieldDescription className="text-center">
          예시 화면입니다. 실제 인증은 연결되어 있지 않습니다.
        </FieldDescription>
      </FieldGroup>
    </form>
  )
}
