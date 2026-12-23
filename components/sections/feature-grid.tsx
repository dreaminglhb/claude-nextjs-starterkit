import { Gauge, Palette, Smartphone } from "lucide-react"

import { Container } from "@/components/common/container"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Gauge,
    title: "빠른 시작",
    description: "App Router 기반 구조와 공용 레이아웃으로 첫 페이지를 바로 만들 수 있습니다.",
  },
  {
    icon: Palette,
    title: "테마 전환",
    description: "라이트, 다크, 시스템 설정을 지원하며 새로고침 후에도 유지됩니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description: "모바일에서는 시트 메뉴로 바뀌어 작은 화면에서도 같은 내비게이션을 씁니다.",
  },
]

export function FeatureGrid() {
  return (
    <section className="border-t py-20">
      <Container className="grid gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-2 size-6 text-primary" aria-hidden />
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </Container>
    </section>
  )
}
