---
description: 변경 사항을 검사하고 한국어 커밋 메시지로 커밋합니다 (push 하지 않음)
argument-hint: [커밋 메시지 힌트 (선택)]
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*), Bash(git reset:*), Bash(npm run typecheck), Bash(npm run lint)
---

현재 저장소의 변경 사항을 커밋합니다. push는 하지 않습니다.

사용자 힌트: $ARGUMENTS

## 1. 상태 확인

- `git status --short`로 변경된 파일을 확인합니다.
- `git diff`와 `git diff --cached`로 실제 변경 내용을 읽습니다.
- `git log -5 --format=%s`로 최근 커밋 메시지 스타일을 확인합니다. 이 저장소는 한국어 메시지를 씁니다 (예: `스타터킷 기본 구조와 예시 페이지 구현`).

## 2. 커밋에서 제외할 파일

아래 파일은 생성물이거나 개인 설정이므로 **절대 스테이징하지 않습니다**. 변경되어 있어도 건너뛰고, 결과 요약에 제외했다고 적습니다.

- `.claude/settings.local.json`, `.env*` (개인 설정·비밀 정보)
- `tsconfig.tsbuildinfo`, `next-env.d.ts`, `.next/`, `node_modules/` (자동 생성)
- `.playwright-mcp/` (브라우저 테스트 산출물)

`AGENTS.md`의 자동 생성 블록은 CLAUDE.md 규칙에 따라 코드 변경과 함께 커밋합니다.

## 3. 검증

변경에 `.ts`, `.tsx`, `.mjs`, `.css` 파일이 포함되어 있으면 다음을 실행합니다.

- `npm run typecheck`
- `npm run lint`

실패하면 커밋하지 말고 실패 출력을 보여준 뒤 멈춥니다. 문서나 설정 파일만 바뀌었다면 이 단계는 건너뜁니다.

## 4. 커밋 단위 나누기

- 서로 관련 없는 변경(예: 기능 추가와 설정 수정)이 섞여 있으면 파일을 그룹별로 나눠 여러 커밋으로 만듭니다.
- 관련 있는 변경이면 하나의 커밋으로 묶습니다.
- 나눈 이유를 짧게 설명합니다.

## 5. 커밋 메시지 작성

- 첫 줄은 `<타입>: <한국어 설명>` 형식으로 씁니다 (72자 이내, 설명은 명사형 종결 권장: `... 추가`, `... 수정`, `... 정리`). 예: `feat: 로그인 폼 유효성 검사 추가`
- 타입은 변경의 성격에 맞춰 아래 중 하나를 고릅니다. 타입 뒤 콜론(`:`) 다음에 공백을 둡니다.
  - `feat`: 새 기능이나 페이지 추가
  - `fix`: 버그 수정
  - `docs`: 문서 변경 (README, CLAUDE.md, 주석 등)
  - `style`: 코드 동작에 영향 없는 포맷·공백·세미콜론 변경
  - `refactor`: 동작은 그대로 두고 코드 구조만 개선
  - `perf`: 성능 개선
  - `test`: 테스트 추가·수정
  - `build`: 빌드 시스템, 의존성 변경 (`package.json`, 패키지 설치 등)
  - `ci`: CI 설정 변경
  - `chore`: 그 밖의 잡무 (설정 파일, `.gitignore`, 생성물 갱신 등)
  - `revert`: 이전 커밋 되돌리기
- 한 커밋에 여러 타입이 섞이면 4번 규칙에 따라 커밋을 나눕니다. 타입을 고르기 애매하면 변경의 주된 목적 기준으로 고릅니다.
- 변경 이유가 중요하면 빈 줄 뒤에 본문을 한두 줄 덧붙입니다.
- 사용자 힌트가 있으면 그 내용을 반영합니다.
- 메시지 맨 끝에 다음 줄을 반드시 붙입니다.

```
Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
```

`git add <파일 경로>`로 파일을 명시해서 스테이징합니다. `git add -A`나 `git add .`는 쓰지 않습니다. 커밋은 HEREDOC으로 메시지를 전달합니다.

```bash
git commit -F - <<'EOF'
<타입>: <한국어 제목>

본문 (선택)

Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
EOF
```

## 6. 마무리

- `git status --short`와 `git log -1 --stat`으로 결과를 확인합니다.
- 커밋 해시, 메시지, 포함된 파일, 제외한 파일을 요약해서 보고합니다.
- push는 하지 않았다고 명시하고, 필요하면 사용자가 요청하도록 안내합니다.
