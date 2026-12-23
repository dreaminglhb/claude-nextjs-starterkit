"use client"

import { useMediaQuery } from "@mantine/hooks"

// Tailwind의 md 기준(768px) 미만을 모바일로 봅니다.
// 검증된 @mantine/hooks를 사용하며, shadcn이 설치한 직접 구현 훅을 대체합니다.
// `shadcn add --overwrite`를 실행하면 이 파일 대신 원본 훅이 덮어써지니 주의하세요.
export function useIsMobile() {
  return useMediaQuery("(max-width: 767px)", false, {
    getInitialValueInEffect: true,
  })
}
