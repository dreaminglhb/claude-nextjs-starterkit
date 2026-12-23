"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { SubmitButton } from "@/components/common/submit-button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { signupSchema, type SignupValues } from "@/lib/validations/auth"

export function SignupForm() {
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },
  })
  const { errors, isSubmitting } = form.formState

  async function onSubmit(values: SignupValues) {
    // 예시 UI입니다. 실제 회원가입 API 호출로 교체하세요.
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success("회원가입 요청이 처리되었습니다 (예시)", {
      description: values.email,
    })
    form.reset()
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="signup-name">이름</FieldLabel>
          <Input
            id="signup-name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...form.register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="signup-email">이메일</FieldLabel>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="signup-password">비밀번호</FieldLabel>
          <Input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          <FieldDescription>8자 이상 입력하세요.</FieldDescription>
          <FieldError errors={[errors.password]} />
        </Field>
        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="signup-confirm">비밀번호 확인</FieldLabel>
          <Input
            id="signup-confirm"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...form.register("confirmPassword")}
          />
          <FieldError errors={[errors.confirmPassword]} />
        </Field>
        <Controller
          control={form.control}
          name="agree"
          render={({ field }) => (
            <Field orientation="horizontal" data-invalid={!!errors.agree}>
              <Checkbox
                id="signup-agree"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-invalid={!!errors.agree}
              />
              <FieldLabel htmlFor="signup-agree" className="font-normal">
                이용약관에 동의합니다
              </FieldLabel>
            </Field>
          )}
        />
        <FieldError errors={[errors.agree]} />
        <SubmitButton pending={isSubmitting} className="w-full">
          가입하기
        </SubmitButton>
      </FieldGroup>
    </form>
  )
}
