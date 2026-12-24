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

- 첫 줄은 한국어로 무엇을 했는지 짧게 씁니다 (72자 이내, 명사형 종결 권장: `... 추가`, `... 수정`, `... 정리`).
- 변경 이유가 중요하면 빈 줄 뒤에 본문을 한두 줄 덧붙입니다.
- 사용자 힌트가 있으면 그 내용을 반영합니다.
- 메시지 맨 끝에 다음 줄을 반드시 붙입니다.

```
Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
```

`git add <파일 경로>`로 파일을 명시해서 스테이징합니다. `git add -A`나 `git add .`는 쓰지 않습니다. 커밋은 HEREDOC으로 메시지를 전달합니다.

```bash
git commit -F - <<'EOF'
제목

본문 (선택)

Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
EOF
```

## 6. 마무리

- `git status --short`와 `git log -1 --stat`으로 결과를 확인합니다.
- 커밋 해시, 메시지, 포함된 파일, 제외한 파일을 요약해서 보고합니다.
- push는 하지 않았다고 명시하고, 필요하면 사용자가 요청하도록 안내합니다.
