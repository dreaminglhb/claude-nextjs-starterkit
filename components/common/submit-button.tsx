import * as React from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type SubmitButtonProps = React.ComponentProps<typeof Button> & {
  pending?: boolean
}

// 제출 중에는 스피너를 보여주고 중복 클릭을 막습니다.
export function SubmitButton({
  pending = false,
  disabled,
  children,
  ...props
}: SubmitButtonProps) {
  return (
    <Button type="submit" disabled={pending || disabled} {...props}>
      {pending && <Spinner />}
      {children}
    </Button>
  )
}
