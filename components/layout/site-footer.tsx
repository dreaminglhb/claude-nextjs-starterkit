import Link from "next/link"

import { Container } from "@/components/common/container"
import { Logo } from "@/components/common/logo"
import { footerNav, mainNav, siteConfig } from "@/config/site"

// 현재 연도는 빌드 시점에 캐시합니다 (cacheComponents에서는 렌더 중 new Date()를 쓸 수 없음).
async function getCopyrightYear() {
  "use cache"
  return new Date().getFullYear()
}

export async function SiteFooter() {
  const year = await getCopyrightYear()
  return (
    <footer className="border-t bg-background">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {[...mainNav, ...footerNav].map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.title}
            </Link>
          ))}
        </nav>
      </Container>
      <Container className="pb-6 text-xs text-muted-foreground">
        © {year} {siteConfig.name}. All rights reserved.
      </Container>
    </footer>
  )
}
