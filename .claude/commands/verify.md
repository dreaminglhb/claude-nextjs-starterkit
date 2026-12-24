---
description: 타입 검사, 린트, (선택) 프로덕션 빌드를 실행하고 결과를 요약합니다
argument-hint: [build]
allowed-tools: Bash(npm run typecheck), Bash(npm run lint), Bash(npm run build), Bash(npx tsc:*), Bash(npx eslint:*)
---

프로젝트 검증을 실행하고 결과를 정직하게 보고합니다.

인자: $ARGUMENTS

## 실행 순서

1. `npm run typecheck` 실행
2. `npm run lint` 실행
3. 인자에 `build`가 포함된 경우에만 `npm run build` 실행

세 단계는 서로 독립적이므로 1, 2번은 함께 실행해도 됩니다. 한 단계가 실패해도 나머지는 계속 실행합니다.

## 보고 형식

- 단계별로 `통과` 또는 `실패`를 먼저 적습니다.
- 실패한 경우 오류 메시지를 파일 경로와 줄 번호가 보이도록 그대로 인용합니다. 요약만 하고 넘어가지 않습니다.
- 실행하지 않은 단계(예: build 인자 없음)는 "실행하지 않음"이라고 명시합니다.
- 오류를 고치라는 요청이 없다면 코드는 수정하지 않습니다. 원인과 수정 방향만 제안합니다.

## 참고

- 이 프로젝트에는 테스트 러너가 없습니다. 테스트가 통과했다고 말하지 마세요.
- UI 변경을 확인하려면 `npm run dev`와 Playwright MCP를 사용하라고 안내합니다. 이 명령은 그것을 실행하지 않습니다.
