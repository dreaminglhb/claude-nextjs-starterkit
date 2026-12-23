import { Logo } from "@/components/common/logo"
import { Badge } from "@/components/ui/badge"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-muted/40 p-4">
      <Logo />
      <Badge variant="outline">예시 UI · 실제 인증 미연결</Badge>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
