# Starter Kit

Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, lucide-react로 만든 웹 스타터킷입니다.
헤더·푸터·대시보드 레이아웃, 테마 전환, 폼 검증, 공용 컴포넌트가 미리 준비되어 있습니다.

## 시작하기

```bash
npm install
npm run dev        # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run typecheck` | TypeScript 타입 검사 |

## 기술 스택

- Next.js 16 (App Router, Cache Components)
- React 19, TypeScript
- Tailwind CSS 4
- shadcn/ui (`base-nova` 스타일, Base UI 기반)
- lucide-react (아이콘)
- next-themes (테마), @mantine/hooks (훅), react-hook-form + zod (폼), date-fns (날짜)

## 페이지와 레이아웃

| 경로 | 파일 | 레이아웃 |
|---|---|---|
| `/` | `app/(marketing)/page.tsx` | Marketing (헤더 + 푸터) |
| `/components` | `app/(marketing)/components/page.tsx` | Marketing |
| `/login`, `/signup` | `app/(auth)/…` | Auth (중앙 카드) |
| `/dashboard` | `app/(dashboard)/dashboard/page.tsx` | Dashboard (사이드바 + 상단바) |

`app/layout.tsx`는 모든 페이지에 공통으로 적용되는 Root 레이아웃입니다. 폰트, 메타데이터, `Providers`(테마, 툴팁, 토스트)를 감쌉니다.

> 인증은 연결되어 있지 않습니다. 로그인·회원가입 폼은 검증과 UI 흐름만 보여주는 예시입니다.
> `components/forms/*`의 `onSubmit`을 실제 API 호출로 바꾸세요.

## 폴더 구조와 계층

의존 방향은 **아래에서 위로만** 향합니다: `ui` → `common` → `layout`·`sections`·`forms` → `app`.
하위 계층은 상위 계층을 import하지 않습니다.

```
app/                         라우트, 레이아웃, loading/error/not-found
components/
  ui/          1계층  shadcn 원본 (직접 수정 최소화)
  common/      2계층  ui를 조합한 공용 컴포넌트 (logo, container, page-header, theme-toggle, stat-card, submit-button, copy-button)
  layout/      3계층  사이트·대시보드 레이아웃 조각 (site-header, site-footer, mobile-nav, app-sidebar, dashboard-header)
  sections/    3계층  랜딩 섹션 (hero, feature-grid, cta)
  forms/       3계층  폼 (login-form, signup-form)
  providers/          전역 Provider (테마, 툴팁, 토스트)
config/site.ts        사이트 이름, 메뉴 (헤더·푸터·사이드바가 공유)
hooks/                커스텀 훅 어댑터 (use-mobile)
lib/
  utils.ts            cn 함수
  validations/        zod 스키마
  mock-data.ts        대시보드 예시 데이터
```

## 새 페이지 추가

1. `app/<경로>/page.tsx`를 만듭니다. 기본 레이아웃은 상위 route group이 정합니다.
2. 여러 페이지가 쓰는 화면 조각은 `components/sections` 또는 `components/layout`에 둡니다.
3. 메뉴에 노출하려면 `config/site.ts`의 `mainNav`, `footerNav`, `dashboardNav`에 항목을 추가합니다.

## 새 컴포넌트 추가

- shadcn 컴포넌트: `npx shadcn@latest add <이름>` (`components.json`의 `base-nova` 스타일 사용)
- 직접 만든 컴포넌트: 쓰임에 따라 `common` / `layout` / `sections` 중 한 곳에 둡니다.

Base UI 기반이므로 `asChild` 대신 **`render` prop**을 씁니다.

```tsx
<DialogTrigger render={<Button variant="outline" />}>열기</DialogTrigger>
<SidebarMenuButton render={<Link href="/dashboard" />}>대시보드</SidebarMenuButton>
```

링크처럼 보이는 버튼은 `buttonVariants()`를 `Link`의 `className`에 씁니다.

## 훅과 유틸리티

- 커스텀 훅은 직접 작성하지 않고 검증된 라이브러리를 씁니다. 기본 선택은 `@mantine/hooks`입니다.
  - 예: `useClipboard`(복사 버튼), `useMediaQuery`(모바일 감지)
- `hooks/use-mobile.ts`는 shadcn `sidebar`가 설치하는 훅을 `@mantine/hooks` 기반으로 바꾼 것입니다.
  **`npx shadcn add --overwrite`를 실행하면 원래 훅으로 되돌아가니 주의하세요.**

## 참고

- `cacheComponents`가 켜져 있습니다. 서버 컴포넌트에서 현재 시간을 읽을 때는 `"use cache"`를 쓰고(푸터 연도 예시), 클라이언트에서 쓸 때는 `<Suspense>`로 감쌉니다.
- 테마는 `next-themes`로 관리하며 기본값은 시스템 설정입니다.
- 이 저장소의 `AGENTS.md`는 `next dev`가 관리하는 파일입니다.
