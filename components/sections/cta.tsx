import Link from "next/link"

import { Container } from "@/components/common/container"
import { buttonVariants } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="border-t py-20">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          이제 나만의 서비스를 만들어 보세요
        </h2>
        <p className="text-muted-foreground">
          <code>app/</code> 폴더에 페이지를 추가하고 <code>components/</code>에서 필요한 조각을 가져다 쓰세요.
        </p>
        <Link href="/components" className={buttonVariants({ size: "lg" })}>
          컴포넌트 둘러보기
        </Link>
      </Container>
    </section>
  )
}
