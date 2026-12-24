---
description: 새 라우트 페이지를 올바른 라우트 그룹에 만들고 네비게이션에 등록합니다
argument-hint: <경로 예: settings 또는 blog/[slug]> <페이지 제목> [marketing|dashboard|auth]
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(npm run typecheck), Bash(npm run lint)
---

새 페이지를 만듭니다. 인자: $ARGUMENTS

인자가 부족하면 경로, 제목, 라우트 그룹을 사용자에게 먼저 묻습니다. 그룹을 주지 않았다면 기본값은 `marketing`입니다.

## 1. 먼저 읽기

- `AGENTS.md`와 `node_modules/next/dist/docs/`에서 페이지, 동적 라우트, `cacheComponents`와 관련된 가이드를 읽습니다. Next.js 16은 이전 버전과 API가 다르므로 기억에 의존하지 않습니다.
- `CLAUDE.md`의 라우팅 구조와 `config/site.ts`를 확인합니다.
- 비슷한 기존 페이지(`app/(marketing)/components/page.tsx`, `app/(dashboard)/dashboard/page.tsx`)를 읽어 구조와 스타일을 맞춥니다.
- `components/common/page-header.tsx`, `components/common/container.tsx`의 props를 확인합니다.

## 2. 라우트 그룹 선택

| 그룹 | 셸 | 용도 |
| --- | --- | --- |
| `(marketing)` | SiteHeader + SiteFooter | 공개 페이지 |
| `(auth)` | 가운데 정렬 카드 | 로그인·가입 류 |
| `(dashboard)` | 사이드바 + DashboardHeader | 로그인 후 화면 |

## 3. 파일 만들기

- `app/(<그룹>)/<경로>/page.tsx`를 만듭니다. URL에는 그룹 이름이 나타나지 않습니다.
- 페이지 제목은 `PageHeader`로 씁니다. 텍스트는 한국어로 씁니다.
- 현재 시각이나 요청마다 달라지는 데이터를 읽는다면 `"use cache"` 또는 `<Suspense>`로 감쌉니다. `cacheComponents: true` 설정 때문입니다.
- 데이터가 필요하면 `lib/mock-data.ts`에 샘플 데이터를 추가합니다. 페이지에서 직접 fetch하지 않습니다.
- 폼이 필요하면 `components/forms/`에 두고, 스키마는 `lib/validations/auth.ts`처럼 `lib/validations/`에 둡니다. 메시지는 한국어로 씁니다.
- `components/ui/`는 수정하지 않습니다.

## 4. 네비게이션 등록

메뉴는 `config/site.ts`에만 정의합니다. 컴포넌트 파일을 직접 고치지 않습니다.

- 헤더에 노출: `mainNav`
- 푸터에 노출: `footerNav`
- 대시보드 사이드바에 노출: `dashboardNav`

아이콘은 `lucide-react`에서 가져옵니다. 등록하지 않아도 되는 페이지라면 이유를 말하고 넘어갑니다.

## 5. 검증

- `npm run typecheck`와 `npm run lint`를 실행하고 결과를 보고합니다.
- 실패하면 고친 뒤 다시 실행합니다.
- 브라우저 확인은 이 명령이 하지 않습니다. 필요하면 `npm run dev` 후 Playwright MCP로 확인하라고 안내합니다.

## 6. 보고

- 만든 파일 경로, 등록한 네비게이션 항목, 검증 결과를 적습니다.
- 커밋하지 않습니다. 커밋은 `/commit`으로 진행하라고 안내합니다.
