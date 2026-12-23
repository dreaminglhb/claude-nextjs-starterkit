import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/common/container"
import { buttonVariants } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Next.js · App Router · shadcn/ui
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          빠르게 시작하는 웹 개발 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          레이아웃, 컴포넌트, 테마 전환이 이미 갖춰져 있어 바로 기능 개발에 집중할 수 있습니다.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/components" className={buttonVariants({ size: "lg" })}>
            컴포넌트 보기
            <ArrowRight />
          </Link>
          <Link
            href="/dashboard"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            대시보드 보기
          </Link>
        </div>
      </Container>
    </section>
  )
}
