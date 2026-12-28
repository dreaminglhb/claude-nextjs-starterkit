#!/usr/bin/env node
// PreToolUse (Edit|Write): 생성물 파일 수정을 차단합니다 (CLAUDE.md 규칙).
import { readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const file = input.tool_input?.file_path;
if (!file) process.exit(0);

const rel = relative(root, resolve(root, file)).split(sep).join("/");
const generated = [
  /^next-env\.d\.ts$/,
  /\.tsbuildinfo$/,
  /^\.next(\/|$)/,
  /^node_modules(\/|$)/,
];

if (generated.some((re) => re.test(rel))) {
  console.error(
    `차단: 생성물 \`${rel}\`은 직접 수정하지 않습니다 (CLAUDE.md). next dev/build가 재생성합니다.`,
  );
  process.exit(2);
}
process.exit(0);
