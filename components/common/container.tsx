import * as React from "react"

import { cn } from "@/lib/utils"

// 가로 폭과 좌우 여백을 맞추는 공용 래퍼입니다.
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  )
}
