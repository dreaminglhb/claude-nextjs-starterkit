import type { LucideIcon } from "lucide-react"
import { LayoutDashboard, LayoutGrid, Sparkles } from "lucide-react"

export const siteConfig = {
  name: "Starter Kit",
  description: "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 만든 웹 스타터킷",
  url: "http://localhost:3000",
}

export type NavItem = {
  title: string
  href: string
  icon?: LucideIcon
}

// 헤더, 모바일 메뉴, 푸터가 함께 사용합니다.
export const mainNav: NavItem[] = [
  { title: "홈", href: "/", icon: Sparkles },
  { title: "컴포넌트", href: "/components", icon: LayoutGrid },
  { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
]

export const footerNav: NavItem[] = [
  { title: "로그인", href: "/login" },
  { title: "회원가입", href: "/signup" },
]

// 대시보드 사이드바 메뉴입니다.
export const dashboardNav: NavItem[] = [
  { title: "개요", href: "/dashboard", icon: LayoutDashboard },
  { title: "컴포넌트", href: "/components", icon: LayoutGrid },
  { title: "홈으로", href: "/", icon: Sparkles },
]
