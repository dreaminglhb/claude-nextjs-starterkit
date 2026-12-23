"use client"

import { useClipboard } from "@mantine/hooks"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

// 클립보드 복사는 검증된 @mantine/hooks의 useClipboard를 사용합니다.
export function CopyButton({ value }: { value: string }) {
  const clipboard = useClipboard({ timeout: 1500 })

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => clipboard.copy(value)}
      aria-label="클립보드에 복사"
    >
      {clipboard.copied ? <Check /> : <Copy />}
      {clipboard.copied ? "복사됨" : "복사"}
    </Button>
  )
}
